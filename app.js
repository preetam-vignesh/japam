let future = JSON.parse(localStorage.getItem("future")) || [];
let completed = JSON.parse(localStorage.getItem("completed")) || [];

let expiredItems = [];
let editingFutureIndex = -1;
let editingCompletedIndex = -1;

function save() {
  localStorage.setItem("future", JSON.stringify(future));
  localStorage.setItem("completed", JSON.stringify(completed));
}

//////////////////// FUTURE ////////////////////

function addTask() {
  let date = document.getElementById("dateInput").value;
  let time = document.getElementById("timeInput").value;
  let place = document.getElementById("placeInput").value;
  let area = document.getElementById("areaInput").value;
  let toldBy = document.getElementById("toldByInput").value;
  let main = document.getElementById("mainPersonInput").value;

  if (!date || !time || !place || !area || !toldBy || !main) {
    alert("⚠️ Fill all fields");
    return;
  }

  future.push({ date, time, place, area, toldBy, main });
  save();
  renderFuture();

  document.getElementById("dateInput").value = "";
  document.getElementById("timeInput").value = "";
  document.getElementById("placeInput").value = "";
  document.getElementById("areaInput").value = "";
  document.getElementById("toldByInput").value = "";
  document.getElementById("mainPersonInput").value = "";
}

function renderFuture() {
  let list = document.getElementById("futureList");
  let warningBox = document.getElementById("warningBox");
  if (!list) return;

  list.innerHTML = "";
  if (warningBox) warningBox.innerHTML = "";

  let now = new Date();
  let active = [];
  expiredItems = [];

  future.forEach((item) => {
    let dt = new Date(item.date + "T" + item.time);

    if (dt < now) expiredItems.push(item);
    else active.push(item);
  });

  future = active;
  save();

  // expired UI
  expiredItems.forEach((item, i) => {
    let div = document.createElement("div");
    div.style = "background:#ffe6e6;padding:10px;margin:10px;border-radius:8px";

    div.innerHTML = `
      ⚠️ Expired Japam<br>
      📅 ${item.date} | ⏰ ${item.time}<br>
      📍 ${item.place} (${item.area})<br>
      👤 ${item.toldBy} | ⭐ ${item.main}<br><br>

      <button onclick="moveToCompleted(${i})">➡️ Move</button>
      <button onclick="deleteExpired(${i})">🗑️ Delete</button>
    `;

    warningBox.appendChild(div);
  });
  future.sort((a, b) => {
    return new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time);
  });

  // active list
  future.forEach((item, i) => {
    let li = document.createElement("li");

    if (editingFutureIndex === i) {
      li.innerHTML = `
    <div class="item-card">

      <div class="form-row">
        <label>📅 Date:</label>
        <input type="date" id="e1" value="${item.date}" />
      </div>

      <div class="form-row">
        <label>⏰ Time:</label>
        <input type="time" id="e2" value="${item.time}" />
      </div>

      <div class="form-row">
        <label>📍 Place:</label>
        <input type="text" id="e3" value="${item.place}" placeholder="Enter place" />
      </div>

      <div class="form-row">
        <label>🗺️ Area:</label>
        <input type="text" id="e4" value="${item.area}" placeholder="Enter area" />
      </div>

      <div class="form-row">
        <label>👤 Told by:</label>
        <input type="text" id="e5" value="${item.toldBy}" placeholder="Who told you?" />
      </div>

      <div class="form-row">
        <label>⭐ Main:</label>
        <input type="text" id="e6" value="${item.main}" placeholder="Japam name" />
      </div>

      <div class="btn-row">
        <button onclick="saveFutureEdit(${i})">💾 Save</button>
        <button onclick="editingFutureIndex=-1;renderFuture()">❌ Cancel</button>
      </div>

    </div>
  `;
    } else {
      li.innerHTML = `
    <div class="item-card">

      <div class="item-row">
        <span class="label">📅 Date</span>
        <span class="value">${item.date}</span>
      </div>

      <div class="item-row">
        <span class="label">⏰ Time</span>
        <span class="value">${item.time}</span>
      </div>

      <div class="item-row">
        <span class="label">📍 Place</span>
        <span class="value">${item.place}</span>
      </div>

      <div class="item-row">
        <span class="label">🗺️ Area</span>
        <span class="value">${item.area}</span>
      </div>

      <div class="item-row">
        <span class="label">👤 Told by</span>
        <span class="value">${item.toldBy}</span>
      </div>

      <div class="item-row">
        <span class="label">⭐ Main</span>
        <span class="value">${item.main}</span>
      </div>

      <div class="btn-row">
        <button onclick="editingFutureIndex=${i};renderFuture()">✏️ Edit</button>
        <button onclick="future.splice(${i},1);save();renderFuture()">🗑️ Delete</button>
      </div>

    </div>
  `;
    }

    list.appendChild(li);
  });
}

function saveFutureEdit(i) {
  future[i] = {
    date: e1.value,
    time: e2.value,
    place: e3.value,
    area: e4.value,
    toldBy: e5.value,
    main: e6.value,
  };

  editingFutureIndex = -1;
  save();
  renderFuture();
}

function moveToCompleted(i) {
  let item = expiredItems[i];
  let moneyVal = prompt("Enter money:");

  if (!moneyVal) return;

  completed.push({ ...item, money: Number(moneyVal) });

  expiredItems.splice(i, 1);
  save();
  renderFuture();
  renderCompleted();
}

function deleteExpired(i) {
  expiredItems.splice(i, 1);
  renderFuture();
}

//////////////////// COMPLETED ////////////////////

function addCompleted() {
  let date = c_date.value;
  let time = c_time.value;
  let place = c_place.value;
  let area = c_area.value;
  let toldBy = c_toldBy.value;
  let main = c_main.value;
  let moneyVal = c_money.value;

  if (!date || !time || !place || !area || !toldBy || !main || !moneyVal) {
    alert("⚠️ Fill all fields");
    return;
  }

  completed.push({
    date,
    time,
    place,
    area,
    toldBy,
    main,
    money: Number(moneyVal),
  });

  save();
  renderCompleted();

  // ✅ CLEAR INPUTS (IMPORTANT FIX)
  document.getElementById("c_date").value = "";
  document.getElementById("c_time").value = "";
  document.getElementById("c_place").value = "";
  document.getElementById("c_area").value = "";
  document.getElementById("c_toldBy").value = "";
  document.getElementById("c_main").value = "";
  document.getElementById("c_money").value = "";
}

function renderCompleted() {
  let list = document.getElementById("completedList");
  if (!list) return;

  list.innerHTML = "";

  completed.sort((a, b) => {
    return new Date(b.date + "T" + b.time) - new Date(a.date + "T" + a.time);
  });

  completed.forEach((item, i) => {
    let li = document.createElement("li");

    if (editingCompletedIndex === i) {
      li.innerHTML = `
      <div class="item-card">

        <div class="form-row">
          <label>📅 Date:</label>
          <input type="date" id="c1" value="${item.date}" />
        </div>

        <div class="form-row">
          <label>⏰ Time:</label>
          <input type="time" id="c2" value="${item.time}" />
        </div>

        <div class="form-row">
          <label>📍 Place:</label>
          <input type="text" id="c3" value="${item.place}" />
        </div>

        <div class="form-row">
          <label>🗺️ Area:</label>
          <input type="text" id="c4" value="${item.area}" />
        </div>

        <div class="form-row">
          <label>👤 Told by:</label>
          <input type="text" id="c5" value="${item.toldBy}" />
        </div>

        <div class="form-row">
          <label>⭐ Main:</label>
          <input type="text" id="c6" value="${item.main}" />
        </div>

        <div class="form-row">
          <label>💰 Money:</label>
          <input type="number" id="c7" value="${item.money}" />
        </div>

        <div class="btn-row">
          <button onclick="saveCompletedEdit(${i})">💾 Save</button>
          <button onclick="editingCompletedIndex=-1;renderCompleted()">❌ Cancel</button>
        </div>

      </div>
    `;
    } else {
      li.innerHTML = `
      <div class="item-card">

        <div class="item-row"><span class="label">📅 Date</span><span class="value">${item.date}</span></div>
        <div class="item-row"><span class="label">⏰ Time</span><span class="value">${item.time}</span></div>
        <div class="item-row"><span class="label">📍 Place</span><span class="value">${item.place}</span></div>
        <div class="item-row"><span class="label">🗺️ Area</span><span class="value">${item.area}</span></div>
        <div class="item-row"><span class="label">👤 Told by</span><span class="value">${item.toldBy}</span></div>
        <div class="item-row"><span class="label">⭐ Main</span><span class="value">${item.main}</span></div>
        <div class="item-row"><span class="label">💰 Money</span><span class="value">₹${item.money}</span></div>

        <div class="btn-row">
          <button onclick="editingCompletedIndex=${i};renderCompleted()">✏️ Edit</button>
          <button onclick="completed.splice(${i},1);save();renderCompleted()">🗑️ Delete</button>
        </div>

      </div>
    `;
    }

    list.appendChild(li);
  });
}

function saveCompletedEdit(i) {
  completed[i] = {
    date: document.getElementById("c1").value,
    time: document.getElementById("c2").value,
    place: document.getElementById("c3").value,
    area: document.getElementById("c4").value,
    toldBy: document.getElementById("c5").value,
    main: document.getElementById("c6").value,
    money: Number(document.getElementById("c7").value),
  };

  editingCompletedIndex = -1;
  save();
  renderCompleted();
}
//////////////////// MONEY (FIXED) ////////////////////

function initMoneyFilters() {
  let m = document.getElementById("monthSelect");
  let y = document.getElementById("yearSelect");
  if (!m || !y) return;

  let now = new Date();
  let cy = now.getFullYear();

  m.innerHTML = "";
  y.innerHTML = "";

  for (let i = 1; i <= 12; i++) {
    m.innerHTML += `<option value="${String(i).padStart(2, "0")}">${i}</option>`;
  }

  for (let i = cy - 2; i <= cy + 2; i++) {
    y.innerHTML += `<option value="${i}">${i}</option>`;
  }

  m.value = String(now.getMonth() + 1).padStart(2, "0");
  y.value = cy;
}

function renderMoney() {
  let list = document.getElementById("moneyList");
  let mbox = document.getElementById("monthlyTotal");
  let obox = document.getElementById("overallTotal");

  if (!list) return;

  let month = document.getElementById("monthSelect")?.value;
  let year = document.getElementById("yearSelect")?.value;

  list.innerHTML = "";

  let monthly = 0;
  let total = 0;

  completed.forEach((c) => {
    let d = new Date(c.date);
    let cm = String(d.getMonth() + 1).padStart(2, "0");
    let cy = String(d.getFullYear());

    total += c.money || 0;

    if (cm === month && cy === year) {
      monthly += c.money || 0;

      let li = document.createElement("li");
      li.innerHTML = `
        📅 Date ${c.date}<br>
        📍 Venue ${c.place}<br>
        💰 Money ₹${c.money}
      `;
      list.appendChild(li);
    }
  });

  if (mbox) mbox.textContent = "₹" + monthly;
  if (obox) obox.textContent = "₹" + total;
}

function showSelectedMonth() {
  renderMoney();
}

//////////////////// INIT ////////////////////

window.onload = function () {
  renderFuture();
  renderCompleted();

  initMoneyFilters();
  renderMoney();
};
