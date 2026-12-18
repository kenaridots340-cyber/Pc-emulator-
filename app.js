const profiles = {
  windows: [
    ["Windows 1.0–3.x","Legacy x86","Historical 16-bit/early Windows releases; engine compatibility required."],
    ["Windows 95 / 98 / Me","Legacy x86","Legacy desktop Windows family."],
    ["Windows NT 3.x / 4.0","Legacy x86","NT workstation/server generation."],
    ["Windows 2000 / XP","x86","Older NT-based desktop releases."],
    ["Windows Vista / 7","x86 / x64","Requires compatible virtual hardware and installation media."],
    ["Windows 8 / 8.1","x86 / x64","Requires a compatible x86 virtual machine."],
    ["Windows 10","x86 / x64","Modern guest; browser memory and CPU limits apply."],
    ["Windows 11","x64","Requires suitable virtual firmware, CPU features, memory and storage."]
  ],
  linux: [
    ["Debian","x86 / x64","Multiple historical and current releases."],
    ["Ubuntu","x86 / x64","Desktop and server profiles."],
    ["Fedora","x86 / x64","Version compatibility depends on virtual hardware."],
    ["Linux Mint","x86 / x64","Desktop Linux profile."],
    ["Arch Linux","x86 / x64","Rolling-release profile."],
    ["openSUSE","x86 / x64","Leap and Tumbleweed profiles."],
    ["Linux distributions — other","x86 / x64","Bring a compatible distribution image."]
  ],
  macos: [
    ["macOS 11 Big Sur","Apple platform / x86-64","Experimental profile; licensing and compatible hardware restrictions apply."],
    ["macOS 12 Monterey","Apple platform / x86-64","Experimental profile; not validated for browser boot."],
    ["macOS 13 Ventura","Apple platform / x86-64","Experimental profile; not validated for browser boot."],
    ["macOS 14 Sonoma","Apple platform / x86-64","Experimental profile; not validated for browser boot."],
    ["macOS 15 Sequoia","Apple platform / x86-64","Experimental profile; not validated for browser boot."],
    ["Hackintosh lab","Experimental","Compatibility research only; no security or licence bypass."]
  ]
};

const family = document.querySelector("#family");
const profile = document.querySelector("#profile");
const cards = document.querySelector("#profileCards");
const file = document.querySelector("#imageFile");
const fileInfo = document.querySelector("#fileInfo");

function drawProfiles() {
  const items = profiles[family.value];
  profile.replaceChildren(...items.map((item, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = item[0];
    return option;
  }));
  cards.replaceChildren(...items.map(item => {
    const card = document.createElement("article");
    card.className = "os-card";
    const kind = document.createElement("div"); kind.className = "kind"; kind.textContent = family.options[family.selectedIndex].text.toUpperCase();
    const title = document.createElement("h3"); title.textContent = item[0];
    const description = document.createElement("p"); description.textContent = item[2];
    const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = item[1];
    card.append(kind,title,description,tag);
    return card;
  }));
  updateSelection();
}

function updateSelection() {
  const item = profiles[family.value][Number(profile.value)];
  document.querySelector("#screenTitle").textContent = item ? item[0] : "Ready for configuration";
  document.querySelector("#screenMessage").textContent = "Profile selected. The emulator runtime is not connected yet; choose installation media to prepare the next milestone.";
  document.querySelector("#architecture").textContent = item ? item[1] : "x86 / x86-64";
  document.querySelector("#screenState").textContent = "ENGINE NOT CONNECTED";
}
family.addEventListener("change", drawProfiles);
profile.addEventListener("change", updateSelection);
file.addEventListener("change", () => {
  const selected = file.files && file.files[0];
  fileInfo.textContent = selected ? selected.name + " · " + (selected.size / 1024 / 1024).toFixed(1) + " MB · selected locally, not uploaded" : "No file selected. Your image stays in your browser; it is not uploaded.";
});
drawProfiles();
