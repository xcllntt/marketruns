/* MarketRuns — know wetin your pot go cost. All data stays on your device. */
(function () {
  "use strict";

  /* ================= INGREDIENTS =================
     unit: how the market sells am. whole:true = you no fit buy half (round up). */
  var ING = {
    rice:        { name: "Rice",                unit: "kg",     price: 2200 },
    tomatoes:    { name: "Fresh tomatoes",      unit: "kg",     price: 1800 },
    tatashe:     { name: "Tatashe (red bell)",  unit: "kg",     price: 2000 },
    rodo:        { name: "Ata rodo (scotch bonnet)", unit: "kg", price: 2800 },
    onions:      { name: "Onions",              unit: "kg",     price: 1800 },
    paste:       { name: "Tomato paste",        unit: "sachet", price: 400,  whole: true },
    vegoil:      { name: "Vegetable oil",       unit: "litre",  price: 4500 },
    palmoil:     { name: "Palm oil",            unit: "litre",  price: 3800 },
    chicken:     { name: "Chicken",             unit: "kg",     price: 5500 },
    beef:        { name: "Beef",                unit: "kg",     price: 7500 },
    goat:        { name: "Goat meat",           unit: "kg",     price: 8500 },
    shaki:       { name: "Shaki (tripe)",       unit: "kg",     price: 6500 },
    ponmo:       { name: "Ponmo",               unit: "piece",  price: 500,  whole: true },
    stockfish:   { name: "Stockfish",           unit: "piece",  price: 1500, whole: true },
    dryfish:     { name: "Dry fish",            unit: "piece",  price: 1200, whole: true },
    smokedfish:  { name: "Smoked fish",         unit: "piece",  price: 1500, whole: true },
    titus:       { name: "Titus (mackerel)",    unit: "kg",     price: 4500 },
    crayfish:    { name: "Ground crayfish",     unit: "cup",    price: 1500 },
    egusi:       { name: "Egusi (ground)",      unit: "cup",    price: 1500 },
    ogbono:      { name: "Ogbono (ground)",     unit: "cup",    price: 2500 },
    ugu:         { name: "Ugu leaves",          unit: "bunch",  price: 800,  whole: true },
    efo:         { name: "Efo (soko/spinach)",  unit: "bunch",  price: 700,  whole: true },
    scent:       { name: "Scent leaves",        unit: "bunch",  price: 400,  whole: true },
    okra:        { name: "Okra",                unit: "kg",     price: 1500 },
    beans:       { name: "Beans (oloyin)",      unit: "kg",     price: 3500 },
    yam:         { name: "Yam",                 unit: "tuber",  price: 3500, whole: true },
    plantain:    { name: "Plantain",            unit: "piece",  price: 500,  whole: true },
    eggs:        { name: "Eggs",                unit: "piece",  price: 250,  whole: true },
    mixveg:      { name: "Mixed veg (carrot, beans…)", unit: "kg", price: 2000 },
    liver:       { name: "Cow liver",           unit: "kg",     price: 6000 },
    greenpepper: { name: "Green pepper",        unit: "piece",  price: 500,  whole: true },
    iru:         { name: "Iru (locust beans)",  unit: "wrap",   price: 300,  whole: true },
    cubes:       { name: "Seasoning cubes",     unit: "piece",  price: 50,   whole: true },
    curry:       { name: "Curry + thyme",       unit: "sachet", price: 300,  whole: true },
    pepsoup:     { name: "Pepper soup spice",   unit: "sachet", price: 500,  whole: true },
    wraps:       { name: "Moi moi leaves/cups", unit: "piece",  price: 50,   whole: true }
  };

  /* ================= RECIPES =================
     qty = for the base number of plates. Scales with the stepper. */
  var RECIPES = [
    { id: "jollof", emoji: "🍚", name: "Jollof Rice", base: 6,
      note: "Party-grade, smoky bottom included free.",
      items: [ ["rice", 1.5], ["tomatoes", 1], ["tatashe", 0.5], ["rodo", 0.1], ["onions", 0.5], ["paste", 2], ["vegoil", 0.35], ["chicken", 1.5], ["cubes", 4], ["curry", 1] ] },
    { id: "egusi", emoji: "🥣", name: "Egusi Soup", base: 6,
      note: "Thick, lumpy, assorted-loaded.",
      items: [ ["egusi", 3], ["palmoil", 0.3], ["beef", 1], ["ponmo", 4], ["stockfish", 2], ["dryfish", 2], ["crayfish", 1], ["rodo", 0.15], ["onions", 0.3], ["ugu", 3], ["iru", 1], ["cubes", 4] ] },
    { id: "friedrice", emoji: "🍛", name: "Fried Rice", base: 6,
      note: "Owambe colours, liver bits and all.",
      items: [ ["rice", 1.5], ["mixveg", 0.8], ["liver", 0.5], ["chicken", 1.5], ["vegoil", 0.3], ["onions", 0.3], ["greenpepper", 2], ["curry", 1], ["cubes", 4] ] },
    { id: "stew", emoji: "🍅", name: "Chicken Stew", base: 10,
      note: "The big Sunday pot wey go last the week.",
      items: [ ["tomatoes", 1.5], ["tatashe", 0.8], ["rodo", 0.2], ["onions", 0.6], ["vegoil", 0.5], ["paste", 2], ["chicken", 2], ["cubes", 4], ["curry", 1] ] },
    { id: "eforiro", emoji: "🥬", name: "Efo Riro", base: 6,
      note: "Vegetable soup wey get levels.",
      items: [ ["efo", 4], ["palmoil", 0.35], ["tatashe", 0.8], ["rodo", 0.2], ["onions", 0.3], ["beef", 0.7], ["shaki", 0.5], ["ponmo", 4], ["dryfish", 2], ["crayfish", 1], ["iru", 2], ["cubes", 4] ] },
    { id: "beans", emoji: "🫘", name: "Beans + Dodo", base: 6,
      note: "Ewa riro with fried plantain on the side.",
      items: [ ["beans", 1.5], ["palmoil", 0.3], ["onions", 0.3], ["rodo", 0.1], ["crayfish", 0.5], ["dryfish", 2], ["plantain", 6], ["vegoil", 0.2], ["cubes", 3] ] },
    { id: "okra", emoji: "🌿", name: "Okra Soup", base: 6,
      note: "Draw soup — make e draw well well.",
      items: [ ["okra", 1], ["palmoil", 0.25], ["beef", 0.8], ["ponmo", 4], ["stockfish", 1], ["crayfish", 1], ["rodo", 0.1], ["onions", 0.2], ["iru", 1], ["cubes", 3] ] },
    { id: "ogbono", emoji: "🍲", name: "Ogbono Soup", base: 6,
      note: "Slippery, serious, satisfying.",
      items: [ ["ogbono", 2], ["palmoil", 0.3], ["beef", 0.8], ["shaki", 0.5], ["dryfish", 2], ["crayfish", 1], ["rodo", 0.1], ["ugu", 2], ["cubes", 3] ] },
    { id: "pepsoup", emoji: "🍜", name: "Goat Pepper Soup", base: 6,
      note: "For cold evening or strong headache.",
      items: [ ["goat", 1.5], ["pepsoup", 2], ["rodo", 0.15], ["onions", 0.2], ["scent", 2], ["yam", 1], ["cubes", 3] ] },
    { id: "moimoi", emoji: "🫓", name: "Moi Moi", base: 10,
      note: "Ten solid wraps, egg and fish inside.",
      items: [ ["beans", 1], ["tatashe", 0.4], ["rodo", 0.1], ["onions", 0.3], ["vegoil", 0.25], ["eggs", 5], ["titus", 0.5], ["wraps", 10], ["cubes", 3] ] },
    { id: "asaro", emoji: "🍠", name: "Yam Porridge", base: 6,
      note: "Asaro wey soft like agreement.",
      items: [ ["yam", 2], ["palmoil", 0.3], ["tomatoes", 0.5], ["tatashe", 0.3], ["rodo", 0.1], ["onions", 0.3], ["crayfish", 0.5], ["smokedfish", 2], ["cubes", 3] ] },
    { id: "jollofsp", emoji: "🍝", name: "Jollof Spaghetti", base: 4,
      note: "Fast, cheap, still sweet.",
      items: [ ["tomatoes", 0.6], ["tatashe", 0.3], ["rodo", 0.1], ["onions", 0.3], ["paste", 1], ["vegoil", 0.2], ["titus", 0.5], ["cubes", 3], ["curry", 1], ["spaghetti", 3] ] }
  ];
  ING.spaghetti = { name: "Spaghetti", unit: "pack", price: 1400, whole: true };

  /* ================= STATE ================= */
  var LS = "marketruns-v1";
  var state = load() || {
    prices: {},          // ingredient id -> user price
    dish: "jollof",
    servings: {},        // dish id -> plates
    list: [],            // { id, name, detail, price, checked }
    budget: "",
    bukaPrice: 4000,
    platesWeek: 5,
    vsDish: "jollof"
  };

  function load() {
    try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {}
  }

  function price(id) {
    return state.prices[id] != null ? state.prices[id] : ING[id].price;
  }

  /* ================= HELPERS ================= */
  function $(id) { return document.getElementById(id); }

  function naira(n) {
    return "₦" + Math.round(n).toLocaleString("en-NG");
  }

  function fmtQty(q, unit, whole) {
    var v = whole ? Math.ceil(q - 1e-9) : Math.round(q * 100) / 100;
    var u = unit;
    if (v !== 1) {
      if (unit === "piece") u = "pieces";
      else if (unit === "bunch") u = "bunches";
      else if (unit === "litre") u = "litres";
      else if (unit === "cup") u = "cups";
      else if (unit === "sachet") u = "sachets";
      else if (unit === "wrap") u = "wraps";
      else if (unit === "tuber") u = "tubers";
      else if (unit === "pack") u = "packs";
    }
    return v + " " + u;
  }

  function recipeById(id) {
    for (var i = 0; i < RECIPES.length; i++) if (RECIPES[i].id === id) return RECIPES[i];
    return RECIPES[0];
  }

  function servingsFor(dishId) {
    var r = recipeById(dishId);
    return state.servings[dishId] || r.base;
  }

  /* Cost of one recipe at N plates. Returns { total, lines: [{id, qty, cost}] } */
  function costRecipe(dishId, plates) {
    var r = recipeById(dishId);
    var scale = plates / r.base;
    var total = 0, lines = [];
    for (var i = 0; i < r.items.length; i++) {
      var ingId = r.items[i][0];
      var ing = ING[ingId];
      var q = r.items[i][1] * scale;
      var qEff = ing.whole ? Math.ceil(q - 1e-9) : q;
      var cost = qEff * price(ingId);
      total += cost;
      lines.push({ id: ingId, qty: q, qtyEff: qEff, cost: cost });
    }
    return { total: total, lines: lines, recipe: r };
  }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ================= TABS ================= */
  var tabs = document.querySelectorAll(".tab");
  function switchTab(name) {
    tabs.forEach(function (t) { t.classList.toggle("active", t.dataset.tab === name); });
    document.querySelectorAll(".tab-panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "panel-" + name);
    });
    window.scrollTo(0, 0);
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { switchTab(t.dataset.tab); });
  });
  $("listChip").addEventListener("click", function () { switchTab("list"); });

  /* ================= COOK TAB ================= */
  function renderDishGrid() {
    var grid = $("dishGrid");
    grid.innerHTML = "";
    RECIPES.forEach(function (r) {
      var b = document.createElement("button");
      b.className = "dish-btn" + (r.id === state.dish ? " active" : "");
      b.innerHTML = "<span>" + r.emoji + "</span>" + r.name;
      b.addEventListener("click", function () {
        state.dish = r.id;
        save();
        renderDishGrid();
        renderRecipe();
      });
      grid.appendChild(b);
    });
  }

  function renderRecipe() {
    var dishId = state.dish;
    var plates = servingsFor(dishId);
    var res = costRecipe(dishId, plates);
    var r = res.recipe;

    $("recipeName").textContent = r.emoji + " " + r.name;
    $("recipeNote").textContent = r.note;
    $("servVal").textContent = plates;

    var table = $("ingTable");
    table.innerHTML = "";
    res.lines.forEach(function (line) {
      var ing = ING[line.id];
      var row = document.createElement("div");
      row.className = "ing-row";

      var info = document.createElement("div");
      info.className = "ing-info";
      info.innerHTML = '<div class="ing-name">' + ing.name + '</div>' +
        '<div class="ing-qty">' + fmtQty(line.qty, ing.unit, ing.whole) + "</div>";

      var priceBox = document.createElement("div");
      priceBox.className = "ing-price";
      var inp = document.createElement("input");
      inp.type = "number";
      inp.inputMode = "numeric";
      inp.min = "0";
      inp.value = price(line.id);
      inp.addEventListener("change", function () {
        var v = parseFloat(inp.value);
        if (isNaN(v) || v < 0) v = ING[line.id].price;
        state.prices[line.id] = v;
        save();
        renderRecipe();
        renderVs();
      });
      priceBox.innerHTML = "<span>₦</span>";
      priceBox.appendChild(inp);
      var unitLbl = document.createElement("span");
      unitLbl.className = "ing-unit";
      unitLbl.textContent = "/" + ing.unit;
      priceBox.appendChild(unitLbl);

      var tot = document.createElement("div");
      tot.className = "ing-total";
      tot.textContent = naira(line.cost);

      row.appendChild(info);
      row.appendChild(priceBox);
      row.appendChild(tot);
      table.appendChild(row);
    });

    $("potTotal").textContent = naira(res.total);
    $("platePrice").textContent = naira(res.total / plates);
  }

  $("servMinus").addEventListener("click", function () {
    var p = servingsFor(state.dish);
    if (p > 1) { state.servings[state.dish] = p - 1; save(); renderRecipe(); }
  });
  $("servPlus").addEventListener("click", function () {
    var p = servingsFor(state.dish);
    if (p < 50) { state.servings[state.dish] = p + 1; save(); renderRecipe(); }
  });

  $("addAllBtn").addEventListener("click", function () {
    var dishId = state.dish;
    var res = costRecipe(dishId, servingsFor(dishId));
    res.lines.forEach(function (line) {
      var ing = ING[line.id];
      state.list.push({
        id: "i" + Date.now() + Math.random().toString(36).slice(2, 6),
        name: ing.name,
        detail: fmtQty(line.qty, ing.unit, ing.whole) + " · " + res.recipe.name,
        price: Math.round(line.cost),
        checked: false
      });
    });
    save();
    renderList();
    updateChip();
    var btn = $("addAllBtn");
    btn.classList.add("done");
    btn.textContent = "✓ E don enter your list";
    setTimeout(function () {
      btn.classList.remove("done");
      btn.textContent = "🧺 Add everything to market list";
    }, 1600);
    toast(res.recipe.name + " ingredients don enter list");
  });

  /* ================= MARKET LIST TAB ================= */
  function listTotals() {
    var est = 0, bought = 0;
    state.list.forEach(function (it) {
      est += it.price || 0;
      if (it.checked) bought += it.price || 0;
    });
    return { est: est, bought: bought };
  }

  function updateChip() {
    var t = listTotals();
    $("listChip").textContent = "🧺 " + naira(t.est - t.bought);
  }

  function renderList() {
    var ul = $("shopList");
    ul.innerHTML = "";

    if (state.list.length === 0) {
      var li = document.createElement("li");
      li.className = "empty-list";
      li.innerHTML = "List empty like month-end account.<br/>Add a pot from the Cook tab, or add items below.";
      ul.appendChild(li);
    }

    state.list.forEach(function (it) {
      var li = document.createElement("li");
      li.className = "shop-item" + (it.checked ? " checked" : "");

      var chk = document.createElement("button");
      chk.className = "check";
      chk.textContent = "✓";
      chk.setAttribute("aria-label", it.checked ? "Mark not bought" : "Mark bought");
      chk.addEventListener("click", function () {
        it.checked = !it.checked;
        save(); renderList(); updateChip();
      });

      var info = document.createElement("div");
      info.className = "si-info";
      info.innerHTML = '<div class="si-name">' + escapeHtml(it.name) + '</div>' +
        (it.detail ? '<div class="si-detail">' + escapeHtml(it.detail) + "</div>" : "");

      var priceBox = document.createElement("div");
      priceBox.className = "si-price";
      priceBox.innerHTML = "<span>₦</span>";
      var inp = document.createElement("input");
      inp.type = "number";
      inp.inputMode = "numeric";
      inp.min = "0";
      inp.value = it.price || 0;
      inp.addEventListener("change", function () {
        var v = parseFloat(inp.value);
        it.price = isNaN(v) || v < 0 ? 0 : v;
        save(); renderStats(); updateChip();
      });
      priceBox.appendChild(inp);

      var del = document.createElement("button");
      del.className = "si-del";
      del.textContent = "✕";
      del.setAttribute("aria-label", "Remove item");
      del.addEventListener("click", function () {
        state.list = state.list.filter(function (x) { return x.id !== it.id; });
        save(); renderList(); updateChip();
      });

      li.appendChild(chk);
      li.appendChild(info);
      li.appendChild(priceBox);
      li.appendChild(del);
      ul.appendChild(li);
    });

    renderStats();
  }

  function renderStats() {
    var t = listTotals();
    var budget = parseFloat(state.budget) || 0;
    var el = $("listStats");
    var html =
      '<div class="stat"><div class="v">' + naira(t.est) + '</div><div class="k">whole list</div></div>' +
      '<div class="stat warn"><div class="v">' + naira(t.bought) + '</div><div class="k">bought so far</div></div>';
    if (budget > 0) {
      var left = budget - t.bought;
      html += '<div class="stat ' + (left < 0 ? "bad" : "good") + '"><div class="v">' + naira(left) +
        '</div><div class="k">' + (left < 0 ? "over budget!" : "still remain") + "</div></div>";
    } else {
      var unb = t.est - t.bought;
      html += '<div class="stat good"><div class="v">' + naira(unb) + '</div><div class="k">left to buy</div></div>';
    }
    el.innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  $("budgetInput").value = state.budget;
  $("budgetInput").addEventListener("input", function () {
    state.budget = this.value;
    save(); renderStats();
  });

  $("addItemBtn").addEventListener("click", addCustomItem);
  $("newItemPrice").addEventListener("keydown", function (e) {
    if (e.key === "Enter") addCustomItem();
  });
  $("newItemName").addEventListener("keydown", function (e) {
    if (e.key === "Enter") addCustomItem();
  });

  function addCustomItem() {
    var name = $("newItemName").value.trim();
    var p = parseFloat($("newItemPrice").value) || 0;
    if (!name) { toast("Wetin be the item name?"); return; }
    state.list.push({
      id: "c" + Date.now(),
      name: name,
      detail: "",
      price: p,
      checked: false
    });
    $("newItemName").value = "";
    $("newItemPrice").value = "";
    save(); renderList(); updateChip();
  }

  $("clearBoughtBtn").addEventListener("click", function () {
    state.list = state.list.filter(function (x) { return !x.checked; });
    save(); renderList(); updateChip();
  });
  $("clearAllBtn").addEventListener("click", function () {
    if (state.list.length && !confirm("Clear the whole list?")) return;
    state.list = [];
    save(); renderList(); updateChip();
  });

  /* ================= COOK vs BUY TAB ================= */
  function renderVsSelect() {
    var sel = $("vsDish");
    sel.innerHTML = "";
    RECIPES.forEach(function (r) {
      var o = document.createElement("option");
      o.value = r.id;
      o.textContent = r.emoji + " " + r.name;
      sel.appendChild(o);
    });
    sel.value = state.vsDish;
  }

  function renderVs() {
    var dishId = state.vsDish;
    var r = recipeById(dishId);
    var res = costRecipe(dishId, r.base);
    var home = res.total / r.base;
    var buka = parseFloat(state.bukaPrice) || 0;
    var platesWeek = Math.max(1, parseInt(state.platesWeek, 10) || 1);

    var savePlate = buka - home;
    var saveMonth = savePlate * platesWeek * 4.33;

    var verdict;
    if (savePlate > 0) {
      var freePlates = home > 0 ? Math.floor((savePlate * platesWeek * 4.33) / home) : 0;
      verdict =
        '<div class="headline">Cooking saves you <em>' + naira(savePlate) + '</em> per plate — about <em>' +
        naira(saveMonth) + "</em> every month.</div>" +
        '<div class="sub">That monthly saving fits <strong>' + freePlates + " extra plates of " + r.name +
        "</strong> — free food, just add your own pepper and stress.</div>";
    } else if (savePlate < 0) {
      verdict =
        '<div class="headline">Ah. Buying is <em class="bad">' + naira(-savePlate) +
        "</em> cheaper per plate right now.</div>" +
        '<div class="sub">Either that buka get connection, or your market prices need a second look. Check the Cook tab prices.</div>';
    } else {
      verdict = '<div class="headline">Perfect tie. Flip a ₦50 coin (if you still get one).</div>';
    }

    $("vsResult").innerHTML =
      '<div class="vs-plates">' +
        '<div class="vs-plate home"><div class="emoji">🍲</div><div class="who">YOUR POT</div><div class="amt">' + naira(home) + '</div><div class="who">per plate</div></div>' +
        '<div class="vs-vs">VS</div>' +
        '<div class="vs-plate"><div class="emoji">🛵</div><div class="who">BUKA / APP</div><div class="amt">' + naira(buka) + '</div><div class="who">per plate</div></div>' +
      '</div>' +
      '<div class="vs-verdict">' + verdict + "</div>";
  }

  $("vsDish").addEventListener("change", function () {
    state.vsDish = this.value;
    save(); renderVs();
  });
  $("vsBuka").value = state.bukaPrice;
  $("vsBuka").addEventListener("input", function () {
    state.bukaPrice = this.value;
    save(); renderVs();
  });
  $("vsPlates").value = state.platesWeek;
  $("vsPlates").addEventListener("input", function () {
    state.platesWeek = this.value;
    save(); renderVs();
  });

  $("resetPricesBtn").addEventListener("click", function () {
    if (!confirm("Reset every ingredient price back to defaults?")) return;
    state.prices = {};
    save(); renderRecipe(); renderVs();
    toast("Prices don reset");
  });

  /* ================= INIT ================= */
  renderDishGrid();
  renderRecipe();
  renderList();
  renderVsSelect();
  renderVs();
  updateChip();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
