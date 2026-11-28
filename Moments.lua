-- Wayfarer's Tales - Moments: little lines when something happens to you
-- (a hard fight, a meal, gathering, a hearthstone, dawn, the bank...).
-- Part of the Senses module (same on/off switch, same rhythm option).
-- Lines and timers live in MomentsData.lua.

local _, KT = ...
local D, W = KT.Data, KT.World
local S = KT.Senses
local Mo = {}
KT.Moments = Mo



local function SpellName(id)
  if not (C_Spell and C_Spell.GetSpellName) then return nil end
  local ok, n = pcall(C_Spell.GetSpellName, id)
  return ok and n or nil
end

-- run a function, and save its error (if any) to the error log
local function Safe(fn, name)
  return function(...)
    local ok, err = pcall(fn, ...)
    if not ok then KT.LogError("Moments " .. name, err) end
  end
end

local function After(sec, fn, name) C_Timer.After(sec, Safe(fn, name or "timer")) end

---------------------------------------------------------------------------
-- Playing a moment
---------------------------------------------------------------------------

-- Rhythm: Rare makes every moment's cooldown longer, Often shorter. Moments tied to
-- something you just did play every time their cooldown allows; only very frequent
-- ones (gathering, recipes...) keep a chance below 1, so they don't fire every time.
local RHYTHM_CD = { [1] = 1.5, [2] = 1, [3] = 0.6 }

local ticking = false -- true while Tick runs (moments on a timer, not reactions)

-- Can moment `key` play now? (its own timer, the gap since the last line, its chance)
local function Ready(key, ghostOK)
  local state = S.State()
  if not state or not S.CanSpeak(ghostOK) then return nil end
  local rule = D.MOMENT_RULES[key]
  if not rule then return nil end
  state.moments = state.moments or {}
  local now = time()
  local cd = (rule.cd or 0) * (RHYTHM_CD[S.Rhythm()] or 1)
  if now - (state.moments[rule.shares or key] or 0) < cd then return nil end
  if now - (state.lastLine or 0) < (rule.gap or 60) then return nil end
  if ticking and not KT.LineGapOK() then return nil end -- timed moments wait after any line
  if (rule.chance or 1) < 1 and math.random() >= rule.chance then return nil end
  return rule, state
end

local function Commit(key, rule, state)
  state.moments[rule.shares or key] = time()
end

-- Pick one of the moment's lines that fits here and now (not the same as last time)
local function PickLine(key, state, ctx)
  local lines = D.MOMENTS[key]
  if not lines then return nil end
  local fits = {}
  for i, line in ipairs(lines) do
    if (not line.draft or S.Testing()) and S.Check(line.when, ctx) then fits[#fits + 1] = i end
  end
  state.momentLine = state.momentLine or {}
  local last = state.momentLine[key]
  if #fits > 1 and last then
    for j = #fits, 1, -1 do if fits[j] == last then table.remove(fits, j) end end
  end
  if #fits == 0 then return nil end
  local i = fits[math.random(#fits)]
  state.momentLine[key] = i
  return lines[i], i
end

-- extra = more facts for the conditions (e.g. the NPC you're dealing with)
function Mo.Play(key, vars, extra)
  local rule, state = Ready(key, extra and extra.ghostOK)
  if not rule then return false end
  local ctx = S.Context()
  for k, v in pairs(extra or {}) do ctx[k] = v end
  local line, i = PickLine(key, state, ctx)
  if not line then return false end
  Commit(key, rule, state)
  -- your gear, for lines that mention it ({cloak}, {boots}, {gloves})
  vars = vars or {}
  vars.cloak, vars.boots, vars.gloves = vars.cloak or ctx.cloak, vars.boots or ctx.boots, vars.gloves or ctx.gloves
  S.Show({ line = line, id = "moment:" .. key .. ":" .. i, src = "moment", kind = "moment" }, false, nil, vars)
  return true
end
local Play = Mo.Play

-- Standing still for a while: "You stop for a moment..." + a line about this place
-- (long lines favoured, like on a first visit).
local function Quiet()
  local ctx = S.Context()
  if ctx.eating or ctx.drinking or ctx.afk then return end
  local rule, state = Ready("quiet")
  if not rule then return end
  local list = {}
  for _, c in ipairs(S.Candidates(ctx, "ambient")) do
    c.kind = "quiet"
    list[#list + 1] = c
  end
  local c = S.PickFrom(list, ctx)
  if not c then return end
  local lead = PickLine("quiet", state, ctx)
  if not lead then return end
  Commit("quiet", rule, state)
  S.Show(c, false, nil, nil, S.LineText(lead))
end

-- Arrived with the hearthstone: the magic, then the place you land in
-- (most precise first: this spot, this sub-zone... then a generic line).
local function Hearth()
  local rule, state = Ready("hearth")
  if not rule then return end
  local ctx = S.Context()
  local lead, i = PickLine("hearth", state, ctx)
  local place = S.PickFrom(S.Candidates(ctx, "hearth"), ctx)
  if not lead and not place then return end
  Commit("hearth", rule, state)
  if place then
    S.Show(place, false, nil, nil, lead and S.LineText(lead))
  else
    S.Show({ line = lead, id = "moment:hearth:" .. i, src = "moment", kind = "moment" })
  end
end

---------------------------------------------------------------------------
-- What happens to you
---------------------------------------------------------------------------

local HasDebuff = W.HasDebuff -- (World.lua)

local function Revive()
  Play(HasDebuff(D.AURA_RES_SICKNESS) and "reviveSick" or "revive")
end

-- Fights: how long it lasted, and how much health you have left once it's over.
-- (During combat the game hides health numbers from addons - "secret values" -
-- so we only look once the fight is over. nil = can't tell.)
local fightStart
local function HealthPct()
  local ok, pct = pcall(function()
    local cur, max = UnitHealth("player"), UnitHealthMax("player")
    if issecretvalue and (issecretvalue(cur) or issecretvalue(max)) then return nil end
    if not cur or not max or max <= 0 then return nil end
    return cur / max
  end)
  return ok and pct or nil
end

local function FightEnded()
  if not fightStart then return end
  local duration = GetTime() - fightStart
  fightStart = nil
  After(2.5, function()
    if UnitIsDeadOrGhost("player") or UnitAffectingCombat("player") then return end
    local left = HealthPct()
    if left and left < D.CLOSE_FIGHT_HEALTH then
      Play("afterFightClose")
    elseif (left and left < D.HARD_FIGHT_HEALTH) or duration >= D.HARD_FIGHT_TIME then
      Play("afterFight")
    end
  end, "fight")
end

-- Falls: when you start falling, note your health; when you land, compare.
-- (Health is hidden from addons in combat: then nothing happens.)
local fallStart, fallHealth
local fallWatch = CreateFrame("Frame")
local fallAcc = 0
fallWatch:SetScript("OnUpdate", function(_, elapsed)
  fallAcc = fallAcc + elapsed
  if fallAcc < 0.1 then return end
  fallAcc = 0
  local ok, err = pcall(function()
    local falling = IsFalling and IsFalling() and true or false
    if falling and not fallStart then
      fallStart, fallHealth = GetTime(), HealthPct()
    elseif not falling and fallStart then
      local duration, before = GetTime() - fallStart, fallHealth
      fallStart, fallHealth = nil, nil
      if before and duration > 0.4 then
        After(0.4, function()
          if UnitIsDeadOrGhost("player") then return end
          local now = HealthPct()
          if not now then return end
          local lost = before - now
          if lost >= D.FALL_HARD then Play("fallHard")
          elseif lost >= D.FALL_MIN then Play("fall") end
        end, "fall")
      end
    end
  end)
  if not ok then fallStart, fallHealth = nil, nil end
end)

-- Eating and drinking

-- What kind of drink is it? (water, milk, juice... from words in its name)
local function DrinkKind(link)
  local name = link and link:match("%[(.-)%]")
  if not name then return nil end
  name = name:lower()
  for _, group in ipairs(D.DRINK_WORDS) do
    for _, word in ipairs(group[2]) do
      if name:find(word, 1, true) then return group[1] end
    end
  end
end

-- The item leaves the bags around the same moment as the buff shows up (Kindred
-- watches the bags): look a little later, and once more if it isn't known yet.
-- Your food diary: how many times this character has eaten / drunk each item.
-- Returns the new count.
-- kind: "food", "drink" or "alcohol" (for the Carnet's three flavors)
local function CountMeal(itemID, kind)
  local state = S.State()
  if not state or not itemID then return nil end
  state.diary = state.diary or {}
  local n = (state.diary[itemID] or 0) + 1
  state.diary[itemID] = n
  if kind then
    state.diaryKind = state.diaryKind or {}
    state.diaryKind[itemID] = kind
  end
  return n
end

-- Alcohol isn't a "drink" for the game (no Drink buff): it makes you tipsy instead.
-- When the game says so, the item you just used goes into the diary as an alcohol.
local drunkMessages
local function OnDrunkMessage(msg)
  if not drunkMessages then
    drunkMessages = {}
    for i = 1, 4 do
      local m = _G["DRUNK_MESSAGE_SELF" .. i]
      if type(m) == "string" then drunkMessages[m] = true end
    end
  end
  if not msg or not drunkMessages[msg] then return end
  local itemID
  if KT.LastConsumable then itemID = KT.LastConsumable(5) end
  if itemID then CountMeal(itemID, "alcohol") end
end

-- A diary line if this food/drink is new, an old favourite or a milestone.
-- Returns true if a line was shown.
local function DiaryLine(drink, itemID, link, n)
  if not n then return false end
  local vars = { item = link, count = n }
  if n == 1 then
    local kind
    if drink then kind = DrinkKind(link) else kind = KT.FoodKind and KT.FoodKind(itemID, link) end
    local base = drink and "firstSip" or "firstTaste"
    local key = kind and D.MOMENTS[base .. "_" .. kind] and (base .. "_" .. kind) or base
    return Play(key, vars)
  end
  if D.MEAL_MILESTONES[n] then
    return Play(drink and "drinkMilestone" or "foodMilestone", vars)
  end
  if n >= D.MEAL_FAMILIAR and math.random() < D.MEAL_FAMILIAR_CHANCE then
    return Play(drink and "familiarDrink" or "familiarFood", vars)
  end
  return false
end

-- Food that isn't appetizing, by words in its name (flavour only: your pet has its own tastes)
local function IsBland(link)
  local name = link:match("%[(.-)%]")
  if not name then return false end
  name = name:lower()
  for _, w in ipairs(D.BLAND_WORDS) do
    if name:find(w, 1, true) then return true end
  end
  return false
end

-- A dish with its own line, by words in its name (D.DISH_LINES): the moment's key, or nil
local function DishLine(link)
  local name = link and link:match("%[(.-)%]")
  if not name then return nil end
  name = name:lower()
  for _, d in ipairs(D.DISH_LINES or {}) do
    for _, w in ipairs(d[1]) do
      if name:find(w, 1, true) then return d[2] end
    end
  end
  return nil
end

-- chained: you're still seated, starting the next item right after the last one
local function MealLine(drink, tries, chained)
  -- (not "KT.LastFood and KT.LastFood(6)": "and" would keep only the first value, the id)
  local itemID, link
  local last = drink and KT.LastDrink or KT.LastFood -- (eating and drinking together: each its own item)
  if last then itemID, link = last(6) end
  if not link and tries < 2 then
    After(1.5, function() MealLine(drink, tries + 1, chained) end, "meal")
    return
  end
  -- a dish with its own line (the spider cake: better than it sounds, thanks to the spices)
  local dish = link and not drink and DishLine(link)
  if dish and D.MOMENTS[dish] then
    CountMeal(itemID, "food") -- (still in your food diary)
    Play(dish, { item = link })
    return
  end
  -- not appetizing (stale bread, spider meat...): its own line, and no "first taste" delight
  local bland = link and not drink and IsBland(link)
  if bland then
    CountMeal(itemID, "food") -- (still in your food diary)
    Play("eatBland", { item = link })
    return -- (its line resting: nothing, rather than "the first bite is always the best")
  elseif link and DiaryLine(drink, itemID, link, CountMeal(itemID, drink and "drink" or "food")) then return end
  -- the usual "you sit down and take a first bite" only for the first item of a meal
  if chained then return end
  if not drink then
    if link then Play("eatItem", { item = link }) else Play("eat") end
    return
  end
  local kind = DrinkKind(link)
  if kind and D.MOMENTS["drink" .. kind] then
    Play("drink" .. kind, { item = link })
  elseif link then
    Play("drinkItem", { item = link })
  else
    Play("drink")
  end
end

local wasEating, wasDrinking, wasCampSit, wasCampBuff, campSitAt
local mealEndAt -- when you last stopped eating or drinking
local function CheckMeal()
  local eating = W.HasAura(D.SPELL_FOOD_AURA, true)
  local drinking = W.HasAura(D.SPELL_DRINK_AURA, true)
  -- the next item right after the last one: you never stood up
  local chained = mealEndAt ~= nil and GetTime() - mealEndAt < D.MEAL_CHAIN
  if eating and not wasEating then
    After(1, function() MealLine(false, 1, chained) end, "eat")
  elseif drinking and not wasDrinking and not eating then
    After(1, function() MealLine(true, 1, chained) end, "drink")
  end
  if (wasEating or wasDrinking) and not eating and not drinking then mealEndAt = GetTime() end
  wasEating, wasDrinking = eating, drinking

  -- campfires: sitting down by one (the 60 s "stay seated" buff), then its rested buff
  local campSit = W.HasAura(D.AURA_CAMP_WELCOME)
  if campSit and not wasCampSit then
    campSitAt = GetTime()
    After(1, function() Play("campSit") end, "camp")
  end
  local campBuff = W.HasAura(D.AURA_CAMP_BENEFITS)
  if campBuff and not wasCampBuff and campSitAt and GetTime() - campSitAt < 180 then
    After(1, function() Play("campRested") end, "camp")
  end
  wasCampSit, wasCampBuff = campSit, campBuff
end

-- Spells you cast: gathering and the hearthstone (found by name, for all ranks)
local SPELL_MOMENTS = { [2366] = "herb", [2575] = "mine", [8613] = "skin", [8690] = "hearth" }
local spellByName = {}
local hearthAt
local herbAt -- when you last gathered an herb (waiting for its loot message)
local fishingSince, fishEndAt -- your line is in the water since... / it just came out (for the catch)
local lastFishEnd, movedSinceFish -- for "settling in" lines: first cast in a while, or after moving
local fishingName -- "Fishing" in your language
local function IsFishing(spellID)
  fishingName = fishingName or SpellName(7620)
  if spellID == 7620 then return true end
  local n = spellID and SpellName(spellID)
  return n ~= nil and n == fishingName
end
local function OnSpell(spellID)
  local key = SPELL_MOMENTS[spellID]
  if not key then
    local name = SpellName(spellID)
    if not name then return end
    if not next(spellByName) or not spellByName._complete then
      local n = 0
      for id, k in pairs(SPELL_MOMENTS) do
        local sn = SpellName(id)
        if sn then spellByName[sn] = k; n = n + 1 end
      end
      spellByName._complete = (n == 4) or nil
    end
    key = spellByName[name]
  end
  if not key then return end
  if key == "hearth" then
    hearthAt = GetTime() -- the line comes once you've arrived
  elseif key == "herb" then
    -- wait for the loot message to know which herb it was (see OnLootMessage);
    -- if none comes, a general herb line
    local t = GetTime()
    herbAt = t
    After(D.HERB_LOOT_WAIT, function()
      if herbAt == t then herbAt = nil; Play("herb") end
    end, "gather")
  else
    After(1, function() Play(key) end, "gather")
  end
end

-- Professions and recipes, from the game's own system messages ("You have learned
-- a new spell: [Engineering]", "You have learned how to create a new item: ...").
-- The game's message formats are turned into patterns, so it works in any language.
-- Something that goes boom? (D.BOOM_WORDS in the item or recipe name)
local function IsBoom(text)
  local name = type(text) == "string" and (text:match("%[(.-)%]") or text):lower() or ""
  for _, w in ipairs(D.BOOM_WORDS or {}) do
    if name:find(w, 1, true) then return true end
  end
  return false
end

local function ToPattern(fmt)
  if type(fmt) ~= "string" then return nil end
  local p = fmt:gsub("([%(%)%.%%%+%-%*%?%[%]%^%$])", "%%%1")
  p = p:gsub("%%%%s", "(.+)")
  p = p:gsub("%%%%d", "%%d+")
  return "^" .. p .. "$"
end

-- Profession names in your language, from their spells (all ranks share the name).
-- Spell ID -> key of the profession's own lines in MomentsData.lua (learn_<key>, rank_<key>).
local PROFESSION_KEYS = {
  [2259] = "alchemy", [2018] = "blacksmithing", [7411] = "enchanting", [4036] = "engineering",
  [2366] = "herbalism", [2108] = "leatherworking", [2575] = "mining", [8613] = "skinning",
  [3908] = "tailoring", [2550] = "cooking", [3273] = "firstaid", [7620] = "fishing",
}
local professionNames -- lowercase name -> key
-- The profession's key if this name is a profession, else nil
local function ProfessionKey(name)
  if not professionNames then
    professionNames = { herbalism = "herbalism", herboristerie = "herbalism" }
    for id, key in pairs(PROFESSION_KEYS) do
      local n = SpellName(id)
      if n then professionNames[n:lower()] = key end
    end
  end
  return name and professionNames[name:lower()] or nil
end
local function IsProfession(name) return ProfessionKey(name) ~= nil end

-- How many professions this character has right now (for the Carnet)
function Mo.ProfessionCount()
  local n = 0
  local lines = GetNumSkillLines and GetSkillLineInfo and GetNumSkillLines() or 0
  for i = 1, lines do
    local ok, name = pcall(GetSkillLineInfo, i)
    if ok and name and IsProfession(name) then n = n + 1 end
  end
  return n
end

-- Professions this character already had (so a new rank isn't taken for a new craft)
local function KnownProfessions(state)
  if state.professions then return state.professions end
  local found = {}
  local lines = GetNumSkillLines and GetSkillLineInfo and GetNumSkillLines() or 0
  for i = 1, lines do
    local ok, name = pcall(GetSkillLineInfo, i)
    if ok and name and IsProfession(name) then found[name:lower()] = true end
  end
  if lines > 0 then state.professions = found end -- skills not loaded yet: try again later
  return found
end

local professionAt = 0
local function OnSystemMessage(msg)
  if type(msg) ~= "string" then return end
  local state = S.State()
  if not state then return end

  local spell = ToPattern(ERR_LEARN_SPELL_S) and msg:match(ToPattern(ERR_LEARN_SPELL_S))
  if spell then
    local name = spell:match("%[(.-)%]") or spell
    local pkey = ProfessionKey(name)
    if not pkey then return end
    local known = KnownProfessions(state)
    local key = name:lower()
    professionAt = GetTime() -- the recipes that come with it don't get their own line
    -- the profession's own lines if it has some, else the general ones
    local general = known[key] and "craftRankUp" or "learnProfession"
    local own = (known[key] and "rank_" or "learn_") .. pkey
    known[key] = true
    Play(D.MOMENTS[own] and own or general, { skill = name })
    return
  end

  local recipe = ToPattern(ERR_LEARN_RECIPE_S) and msg:match(ToPattern(ERR_LEARN_RECIPE_S))
  if recipe and GetTime() - professionAt > 10 then
    Play(IsBoom(recipe) and "learnRecipe_boom" or "learnRecipe", { item = recipe })
  end
end

-- Loot and crafting, from the game's own loot messages ("You receive loot: ...",
-- "You receive item: ..." for quest rewards, "You create: ...").
local LOOT_FORMATS = { "LOOT_ITEM_SELF", "LOOT_ITEM_SELF_MULTIPLE", "LOOT_ITEM_PUSHED_SELF", "LOOT_ITEM_PUSHED_SELF_MULTIPLE" }
local CREATE_FORMATS = { "LOOT_ITEM_CREATED_SELF", "LOOT_ITEM_CREATED_SELF_MULTIPLE" }
local patternCache = {}
local function MatchAny(msg, names)
  for _, n in ipairs(names) do
    local p = patternCache[n]
    if p == nil then p = ToPattern(_G[n]) or false; patternCache[n] = p end
    if p then
      local item = msg:match(p)
      if item then return item end
    end
  end
end

-- Item quality (3 = rare, 4 = epic, 5 = legendary) and ID, from a link
local QUALITY_COLORS = { ff0070dd = 3, ffa335ee = 4, ffff8000 = 5 }
local function Quality(link)
  local id = tonumber(link:match("item:(%d+)"))
  if id and C_Item and C_Item.GetItemQualityByID then
    local ok, q = pcall(C_Item.GetItemQualityByID, id)
    if ok and type(q) == "number" then return q, id end
  end
  local color = link:match("|c(%x%x%x%x%x%x%x%x)")
  return color and QUALITY_COLORS[color:lower()] or nil, id
end

local function OnLootMessage(msg)
  if type(msg) ~= "string" then return end
  local created = MatchAny(msg, CREATE_FORMATS)
  if created then
    local q, id = Quality(created)
    local state = S.State()
    local n
    if state and id then
      state.crafted = state.crafted or {}
      n = (state.crafted[id] or 0) + 1
      state.crafted[id] = n
    end
    if q and q >= 4 then Play("craftEpic", { item = created })
    elseif q == 3 then Play("craftRare", { item = created })
    elseif n == 1 then Play(IsBoom(created) and "craftFirst_boom" or "craftFirst", { item = created }) end
    return
  end
  local looted = MatchAny(msg, LOOT_FORMATS)
  if not looted then return end
  -- what you just pulled out of the water: a fish (the first of its kind?) or something else
  if fishEndAt and GetTime() - fishEndAt < 6 then
    fishEndAt = nil
    local id = tonumber(looted:match("item:(%d+)"))
    local isFish = id and (D.FISH_CATCH[id] or (KT.FoodKind and KT.FoodKind(id, looted) == "fish"))
    local state = S.State()
    if isFish and state then
      state.fishCaught = state.fishCaught or {}
      local first = not state.fishCaught[id]
      state.fishCaught[id] = (state.fishCaught[id] or 0) + 1
      if first and Play("fishFirst", { item = looted }) then return end
      Play("fishCatch", { item = looted })
      return
    end
    local q = Quality(looted)
    if not q or q < 3 then Play("fishJunk", { item = looted }) return end
    -- a rare find from the water: the rare loot lines below
  end
  -- the herb you just gathered: its own lines if it has some
  if herbAt and GetTime() - herbAt < D.HERB_LOOT_WAIT then
    local herb = D.HERBS[tonumber(looted:match("item:(%d+)"))]
    if herb then
      herbAt = nil
      local key = D.MOMENTS["herb_" .. herb] and ("herb_" .. herb) or "herb"
      Play(key, { item = looted })
      return
    end
  end
  local q = Quality(looted)
  if not q or q < 3 then return end
  Play((q >= 5 and "lootLegendary") or (q == 4 and "lootEpic") or "lootRare", { item = looted })
end

-- A brand new character: where you open your eyes (race) and what you feel (class).
-- Only once per character, only at level 1 with no experience yet. Characters
-- that already existed are marked silently the first time.
local function Birth()
  local state = S.State()
  if not state or state.born then return end
  state.born = time()
  if (UnitLevel("player") or 0) > 1 or (UnitXP("player") or 0) > 0 then return end
  if not KT.ModuleOn("senses") then return end
  local _, race = UnitRace("player")
  local _, class = UnitClass("player")
  local r = D.BIRTH_RACE[race] or D.BIRTH_RACE.default
  local c = D.BIRTH_CLASS[class]
  local text = S.LineText(r) .. (c and (" " .. S.LineText(c)) or "")
  state.lastLine = time()
  KT.NarrateText("senses", "birth", text, nil, true)
end

-- after the intro cinematic, if there is one
local waitingBirth = false
local function CheckBirth()
  if InCinematic and InCinematic() then
    waitingBirth = true
  else
    After(3, Birth, "birth")
  end
end

---------------------------------------------------------------------------
-- Every few seconds: flights, dawn and dusk, stepping in and out, standing still
---------------------------------------------------------------------------

local stillSince, quietDone, taxiSince, lastNight, lastIndoors, wasDead, lastHour
local wasSick, sickEndAt -- resurrection sickness: on you last time / just wore off (GetTime)
local sickFought         -- the "you're not up to fighting" line already played this sickness

local function Tick()
  if not S.State() then return end
  local now = GetTime()

  -- back to life?
  local dead = UnitIsDeadOrGhost("player") and true or false
  if wasDead and not dead then
    lastIndoors, stillSince, quietDone = nil, nil, nil
    wasDead = false
    After(2, Revive, "revive")
    return
  end
  wasDead = dead

  -- resurrection sickness wearing off (if another line just played, it waits a little)
  local sick = not dead and HasDebuff(D.AURA_RES_SICKNESS)
  if sick and not wasSick then sickFought = nil end
  if wasSick and not sick and not dead then sickEndAt = now end
  wasSick = sick
  if sickEndAt then
    if now - sickEndAt > 60 then sickEndAt = nil
    elseif Play("sickEnd") then sickEndAt = nil end
  end
  if dead then stillSince = nil return end

  -- landing after a long flight
  local onTaxi = UnitOnTaxi and UnitOnTaxi("player") or false
  if onTaxi then
    taxiSince = taxiSince or now
  elseif taxiSince then
    local duration = now - taxiSince
    taxiSince = nil
    if duration >= D.LONG_FLIGHT then After(2, function() Play("landing") end, "landing") end
  end

  -- arrived with the hearthstone
  if hearthAt and now - hearthAt > 3 then
    if now - hearthAt < 120 then Hearth() end
    hearthAt = nil
  end

  -- dawn and dusk (outdoors, not in a dungeon)
  local night = W.IsNight()
  local indoors = IsIndoors and IsIndoors() or false
  if lastNight ~= nil and night ~= lastNight and not indoors and not IsInInstance() then
    Play(night and "dusk" or "dawn")
  end
  lastNight = night

  -- stepping in or out
  -- (a painted region may have its own line for walking into its houses: Raven Hill's ruins)
  if lastIndoors ~= nil and indoors ~= lastIndoors and not onTaxi then
    if not (indoors and S.RegionEvent("goIn", nil, true)) then Play(indoors and "goIn" or "goOut") end
  end
  lastIndoors = indoors

  -- a new hour on the game clock: Darkshire's great clock strikes it (painted regions' "hour" lines)
  local hour = GetGameTime()
  if lastHour ~= nil and hour ~= lastHour then S.RegionEvent("hour") end
  lastHour = hour

  -- your hunter pet reacts to the rain or the snow now and then (the line checks the sky and the rain)
  if KT.ModuleOn("kindred") and UnitExists("pet") and not UnitIsDead("pet") and UnitCreatureFamily
    and UnitCreatureFamily("pet") and not onTaxi then
    local w = S.Weather()
    if w and w.confirmed and w.name == "rain" then Play("petRain", { pet = UnitName("pet") }) end
    if w and w.confirmed and w.name == "snow" then Play("petSnow", { pet = UnitName("pet") }) end
  end

  -- standing still for a while (not AFK, not fighting, not swimming)
  -- fishing: no "you stop to look around" (you're busy), a fishing line instead after a while
  if fishingSince and now - fishingSince > 12 then Play("fishWait") end
  if not fishingSince and S.Moving() then movedSinceFish = true end
  local busy = onTaxi or UnitAffectingCombat("player") or KT.IsAFK() or IsSwimming() or fishingSince
  if busy or S.Moving() then
    stillSince, quietDone = nil, nil
  else
    stillSince = stillSince or now
    if not quietDone and now - stillSince >= D.QUIET_AFTER then
      quietDone = true -- once per stop: move again to get another one
      Quiet()
    end
  end
end

---------------------------------------------------------------------------
-- Events
---------------------------------------------------------------------------

local ERRANDS = { BANKFRAME_OPENED = "bank", MAIL_SHOW = "mail", AUCTION_HOUSE_SHOW = "auction", TRAINER_SHOW = "trainer" }

-- NPC log: every NPC you deal with is noted (id, name, sex, zone, and the race if the
-- game gives it), so we can later write lines for specific NPCs or their people.
-- Saved in db.npcs, listed in the report.
local NPC_EVENTS = { BANKFRAME_OPENED = "bank", MERCHANT_SHOW = "vendor", TRAINER_SHOW = "trainer",
  GOSSIP_SHOW = "talk", AUCTION_HOUSE_SHOW = "auction", TAXIMAP_OPENED = "flight" }

local function LogNPC(kind)
  local db = KT.GetDB()
  if not db then return end
  local ok, guid = pcall(UnitGUID, "npc")
  if not ok or type(guid) ~= "string" then return end
  local unitType, _, _, _, _, npcID = strsplit("-", guid)
  if unitType ~= "Creature" or not npcID then return end
  -- saved in dev mode (for our report); otherwise it only serves the NPC lines
  local e = (db.npcs and db.npcs[npcID]) or { first = time() }
  local okN, name = pcall(UnitName, "npc")
  if okN and type(name) == "string" then e.name = name end
  local okS, sex = pcall(UnitSex, "npc")
  if okS and type(sex) == "number" then e.sex = sex end -- 2 = male, 3 = female
  local okR, race = pcall(UnitRace, "npc")
  if okR and type(race) == "string" then e.race = race end
  local okT, ctype = pcall(UnitCreatureType, "npc")
  if okT and type(ctype) == "string" then e.ctype = ctype end
  e.zone, e.sub = GetRealZoneText(), GetSubZoneText()
  e.kinds = e.kinds or {}
  e.kinds[kind] = true
  e.n, e.last = (e.n or 0) + 1, time()
  if KT.IsDev() then -- (saved for us only: testers note the NPCs they want with Homework)
    db.npcs = db.npcs or {}
    db.npcs[npcID] = e
  end
  return { id = tonumber(npcID), name = e.name, sex = e.sex, kind = kind }
end

-- What an NPC does for you, for the generic visit lines: an innkeeper (noted, or by name),
-- else the window they just opened, else their noted role, else the window they opened before.
local SERVICE_OF_KIND = { bank = "banker", flight = "flight_master", auction = "auctioneer",
  trainer = "trainer", vendor = "vendor" }
local function ServiceOfRole(role)
  if not role then return nil end
  if role == "innkeeper" or role == "banker" or role == "flight_master" or role == "auctioneer" then return role end
  if role:find("^trainer") then return "trainer" end
  if role:find("^vendor") or role == "food" or role == "bowyer" or role == "armorer" then return "vendor" end
end
local function NpcService(info, known, state)
  local name = info.name or ""
  if known.role == "innkeeper" or name:find("^Aubergiste ") or name:find("l'aubergiste$")
    or name:find("^Innkeeper ") then return "innkeeper" end
  return SERVICE_OF_KIND[info.kind or ""] or ServiceOfRole(known.role)
    or SERVICE_OF_KIND[state.npcServices[info.id] or ""]
end

-- NPCs with visit lines of their own (Allison, Dungar...): they keep those, no generic ones
local ownVisits
local function HasOwnVisits(id)
  if not ownVisits then
    ownVisits = {}
    for _, l in ipairs(D.MOMENTS.npc) do
      local w = l.when
      if w and w.npcID and (w.visitsAtLeast or w.visitsBelow) then
        for _, x in ipairs(type(w.npcID) == "table" and w.npcID or { w.npcID }) do ownVisits[x] = true end
      end
    end
  end
  return ownVisits[id]
end

-- A line about the NPC you're dealing with, if we know their race and role (D.NPCS).
-- An NPC's name as it reads in a sentence. In French, a name that starts with a job
-- ("Aubergiste Allison") becomes "l'aubergiste Allison" (D.NPC_TITLES_FR); the line's
-- first letter is capitalized when it's shown.
local function NpcName(name, sex)
  if not name or not (KT.CurrentLanguage and KT.CurrentLanguage() == "fr") then return name end
  local first, rest = name:match("^(%S+)%s+(.+)$")
  local t = first and D.NPC_TITLES_FR and D.NPC_TITLES_FR[first]
  if not t then return name end
  if type(t) == "table" then t = (sex == 3 and t[2]) or t[1] end
  return t .. " " .. rest
end

-- Returns true if a line was shown.
local function NPCLine(info)
  local known = info and info.id and D.NPCS[info.id]
  local state = S.State()
  if not known or not state then return false end
  -- visits: coming back after more than 30 minutes away counts as a new visit; for the
  -- spirit healer, each death is a new visit (one line per death).
  -- since = seconds since you last saw them, at the start of this visit
  local healer = known.role == "spirit_healer"
  local now = time()
  state.npcVisits = state.npcVisits or {}
  state.npcLine = state.npcLine or {}
  state.npcServices = state.npcServices or {} -- the service window each NPC opened (bank, flight...)
  if info.kind and SERVICE_OF_KIND[info.kind] then state.npcServices[info.id] = info.kind end
  local v = state.npcVisits[info.id] or { n = 0, last = 0 }
  local newVisit
  if healer then newVisit = v.last < (state.diedAt or 0) or now - v.last > D.NPC_VISIT_GAP
  else newVisit = now - v.last > D.NPC_VISIT_GAP end
  if newVisit then
    v.n, v.since = v.n + 1, v.last > 0 and (now - v.last) or nil
    -- a generic "you're a regular" line this visit? (decided once per visit, half the time;
    -- NPCs with visit lines of their own keep those)
    v.generic = not healer and v.n >= 2 and not HasOwnVisits(info.id) and math.random() < D.NPC_GENERIC_CHANCE
  end
  v.last = now
  state.npcVisits[info.id] = v
  local lineAt = state.npcLine[info.id] or 0
  if healer then
    if not newVisit and lineAt >= (state.diedAt or 0) then return false end -- already had this death's line
  elseif now - lineAt < D.NPC_LINE_CD then return false end
  local visitKey = known.persona and "npcPersona" or "npcVisit" -- (a personality replaces the generic and role lines)
  if Play(v.generic and visitKey or "npc", { npc = NpcName(info.name, info.sex) }, { npcRace = known.race,
    npcRole = known.role, npcSex = info.sex, npcID = info.id, npcVisits = v.n, npcSince = v.since,
    npcService = NpcService(info, known, state), npcPersona = known.persona, ghostOK = healer }) then
    state.npcLine[info.id] = time()
    v.generic = nil
    return true
  end
  return false
end

---------------------------------------------------------------------------
-- Under water: the breath bar shows up (MIRROR_TIMER_START "BREATH") while you hold your breath
---------------------------------------------------------------------------

local dive -- { at, air = seconds of breath at the start, max, low = said, ticker }
local function EndDive()
  if dive and dive.ticker then dive.ticker:Cancel() end
  local held = dive and GetTime() - dive.at or 0
  dive = nil
  if held >= 20 then Play("surface") end -- a long dive: that first breath of air
end
local function OnBreathStart(value, maxValue, scale, paused)
  -- the bar fills up again (scale >= 0): you're back at the surface
  if (tonumber(scale) or -1) >= 0 then EndDive() return end
  local max = (tonumber(maxValue) or 0) / 1000
  if max <= 0 or dive then return end
  dive = { at = GetTime(), air = (tonumber(value) or 0) / 1000, max = max }
  if paused and paused ~= 0 then return end -- (water breathing: no rush)
  dive.ticker = C_Timer.NewTicker(1, function()
    if not dive or dive.low then return end
    if dive.air - (GetTime() - dive.at) <= dive.max * 0.3 then
      dive.low = true
      Play("breathLow")
    end
  end)
  local water = KT.Elements and KT.Elements.env and KT.Elements.env.water
  if not (water and water <= 8 and Play("diveCold")) then Play("dive") end
end

local f = CreateFrame("Frame")
for _, ev in ipairs({ "PLAYER_LOGIN", "PLAYER_REGEN_DISABLED", "PLAYER_REGEN_ENABLED", "CHAT_MSG_SYSTEM", "CHAT_MSG_LOOT", "CINEMATIC_STOP",
  "BANKFRAME_OPENED", "MAIL_SHOW", "AUCTION_HOUSE_SHOW", "TRAINER_SHOW", "MERCHANT_SHOW", "GOSSIP_SHOW", "TAXIMAP_OPENED",
  "QUEST_ACCEPTED", "QUEST_TURNED_IN", "UI_INFO_MESSAGE", "PLAYER_DEAD", "MIRROR_TIMER_START", "MIRROR_TIMER_STOP" }) do
  pcall(f.RegisterEvent, f, ev)
end
-- only about you (not every unit around)
for _, ev in ipairs({ "UNIT_AURA", "UNIT_SPELLCAST_SUCCEEDED", "UNIT_SPELLCAST_CHANNEL_START", "UNIT_SPELLCAST_CHANNEL_STOP" }) do
  if not (f.RegisterUnitEvent and pcall(f.RegisterUnitEvent, f, ev, "player")) then
    pcall(f.RegisterEvent, f, ev)
  end
end

f:SetScript("OnEvent", function(_, event, ...)
  local ok, err = pcall(function(...)
    local npcInfo
    if NPC_EVENTS[event] then
      local okL, info = pcall(LogNPC, NPC_EVENTS[event])
      if okL then npcInfo = info end
    end
    if event == "PLAYER_LOGIN" then
      C_Timer.NewTicker(5, Safe(function()
        ticking = true
        local ok, err = pcall(Tick)
        ticking = false
        if not ok then error(err, 0) end
      end, "tick"))
      After(3, CheckBirth, "birth") -- a brand new character?
      -- remember the professions you already have (skills may load a bit later)
      After(5, function() if S.State() then KnownProfessions(S.State()) end end, "professions")
      wasEating = W.HasAura(D.SPELL_FOOD_AURA, true)
      wasDrinking = W.HasAura(D.SPELL_DRINK_AURA, true)
    elseif event == "PLAYER_REGEN_DISABLED" then
      fightStart = GetTime()
      -- fighting while still sick from the spirit healer (once per sickness)
      if not sickFought and HasDebuff(D.AURA_RES_SICKNESS) then
        sickFought = true
        After(1, function() Play("sickFight") end, "sickFight")
      end
    elseif event == "PLAYER_REGEN_ENABLED" then
      FightEnded()
    elseif event == "MIRROR_TIMER_START" then
      local timer, value, maxValue, scale, paused = ...
      if timer == "BREATH" then pcall(OnBreathStart, value, maxValue, scale, paused) end
    elseif event == "MIRROR_TIMER_STOP" then
      if ... == "BREATH" then pcall(EndDive) end
    elseif event == "PLAYER_DEAD" then
      local st = S.State()
      if st then st.diedAt = time() end -- (the spirit healer: one visit per death)
    elseif event == "CINEMATIC_STOP" then
      if waitingBirth then
        waitingBirth = false
        After(2, Birth, "birth")
      end
    elseif event == "CHAT_MSG_LOOT" then
      local msg = ...
      After(0.5, function() OnLootMessage(msg) end, "loot") -- after the game's own message
    elseif event == "CHAT_MSG_SYSTEM" then
      local msg = ...
      After(0.5, function() OnSystemMessage(msg) end, "learn") -- after the game's own message
      After(1, function() OnDrunkMessage(msg) end, "alcohol") -- tipsy: an alcohol for the diary (once the bottle has left the bags)
      if ERR_NEWTAXIPATH and msg == ERR_NEWTAXIPATH then After(1.5, function() Play("flightNew") end, "flight") end
    elseif ERRANDS[event] then
      -- the NPC's own line if we know them, else the errand's line (bank, mail...)
      local key = ERRANDS[event]
      After(0.3, function()
        if NPCLine(npcInfo) then return end
        -- the mailbox only has something to say when there's mail waiting
        if key == "mail" and not (HasNewMail and HasNewMail()) then return end
        Play(key)
      end, "errand")
    elseif NPC_EVENTS[event] then
      After(0.3, function() NPCLine(npcInfo) end, "npc")
    elseif event == "QUEST_ACCEPTED" then
      -- (questLogIndex, questID) in some clients, (questID) in others
      local a, b = ...
      local id = b or a
      local key = id and ("questAccept_" .. tostring(id))
      if key and D.MOMENTS[key] then
        After(1, function() Play(key) end, "quest")
      elseif id then
        -- a wanted poster ("Avis de recherche", "Wanted"): you take the parchment
        After(1, function()
          local title
          if C_QuestLog and C_QuestLog.GetTitleForQuestID then
            local ok, t = pcall(C_QuestLog.GetTitleForQuestID, id)
            if ok and type(t) == "string" then title = t end
          end
          title = title and title:lower() or ""
          for _, w in ipairs(D.WANTED_WORDS) do
            if title:find(w, 1, true) then Play("questWanted") return end
          end
        end, "quest")
      end
    elseif event == "UI_INFO_MESSAGE" then
      -- "New flight path discovered!" (args: type, message; or just the message in older clients)
      local a, b = ...
      local msg = type(b) == "string" and b or a
      if ERR_NEWTAXIPATH and msg == ERR_NEWTAXIPATH then After(1.5, function() Play("flightNew") end, "flight") end
    elseif event == "QUEST_TURNED_IN" then
      local id = ...
      local key = id and ("questDone_" .. tostring(id))
      if key and D.MOMENTS[key] then After(1.5, function() Play(key) end, "quest") end
    else
      local unit = ...
      if unit ~= "player" then return end
      if event == "UNIT_AURA" then
        CheckMeal()
      elseif event == "UNIT_SPELLCAST_CHANNEL_START" then
        if IsFishing(select(3, ...)) then
          fishingSince = GetTime()
          local fresh = not lastFishEnd or GetTime() - lastFishEnd > D.FISH_FRESH or movedSinceFish
          movedSinceFish = false
          After(1, function() Play("fishCast", nil, { fishFresh = fresh }) end, "fish")
        end
      elseif event == "UNIT_SPELLCAST_CHANNEL_STOP" then
        if fishingSince then fishingSince, fishEndAt, lastFishEnd = nil, GetTime(), GetTime() end
      elseif event == "UNIT_SPELLCAST_SUCCEEDED" then
        OnSpell(select(3, ...))
      end
    end
  end, ...)
  if not ok then KT.LogError("Moments " .. tostring(event), err) end
end)
