(() => {
  const money = value => `₹${Number(value).toLocaleString('en-IN')}`;
  const parts = {
    cpu: [
      { id: 'r5-7600', name: 'AMD Ryzen 5 7600 · 6 cores', price: 19500, socket: 'AM5', watts: 90, tier: 1 },
      { id: 'r7-9700x', name: 'AMD Ryzen 7 9700X · 8 cores', price: 27100, socket: 'AM5', watts: 120, tier: 2 },
      { id: 'r9-9900x', name: 'AMD Ryzen 9 9900X · 12 cores', price: 39500, socket: 'AM5', watts: 170, tier: 3 },
      { id: 'i5-14600kf', name: 'Intel Core i5-14600KF · 14 cores', price: 24500, socket: 'LGA1700', watts: 180, tier: 2 },
      { id: 'i7-14700f', name: 'Intel Core i7-14700F · 20 cores', price: 39900, socket: 'LGA1700', watts: 190, tier: 3 }
    ],
    board: [
      { id: 'a620', name: 'A620M AM5 · DDR5', price: 8500, socket: 'AM5', watts: 45 },
      { id: 'b650', name: 'B650M AM5 · DDR5', price: 12500, socket: 'AM5', watts: 55 },
      { id: 'b850', name: 'B850 AM5 · DDR5 · Wi-Fi', price: 18900, socket: 'AM5', watts: 60 },
      { id: 'b760', name: 'B760M LGA1700 · DDR5', price: 13900, socket: 'LGA1700', watts: 55 },
      { id: 'z790', name: 'Z790 LGA1700 · DDR5', price: 22900, socket: 'LGA1700', watts: 65 }
    ],
    gpu: [
      { id: 'integrated', name: 'Integrated graphics · no separate GPU', price: 0, watts: 35, tier: 0, label: 'Integrated graphics' },
      { id: 'rtx-5060', name: 'GeForce RTX 5060 · 8GB', price: 34900, watts: 155, tier: 1, label: 'RTX 5060' },
      { id: 'rx-9060xt', name: 'Radeon RX 9060 XT · 16GB', price: 45900, watts: 190, tier: 2, label: 'RX 9060 XT' },
      { id: 'rtx-5070', name: 'GeForce RTX 5070 · 12GB', price: 64900, watts: 250, tier: 3, label: 'RTX 5070' },
      { id: 'rtx-5080', name: 'GeForce RTX 5080 · 16GB', price: 129900, watts: 360, tier: 4, label: 'RTX 5080' }
    ],
    ram: [
      { id: '32-ddr5', name: '32GB DDR5 · 2 × 16GB', price: 10900, capacity: 32 },
      { id: '64-ddr5', name: '64GB DDR5 · 2 × 32GB', price: 19900, capacity: 64 },
      { id: '96-ddr5', name: '96GB DDR5 · 2 × 48GB', price: 28900, capacity: 96 }
    ],
    storage: [
      { id: '1tb-gen4', name: '1TB NVMe PCIe 4.0 SSD', price: 7900 },
      { id: '2tb-gen4', name: '2TB NVMe PCIe 4.0 SSD', price: 13900 },
      { id: '4tb-gen4', name: '4TB NVMe PCIe 4.0 SSD', price: 27900 },
      { id: '2tb-gen5', name: '2TB NVMe PCIe 5.0 SSD', price: 25900 }
    ],
    psu: [
      { id: '650-bronze', name: '650W 80+ Bronze', price: 5900, watts: 650 },
      { id: '750-gold', name: '750W 80+ Gold · modular', price: 8900, watts: 750 },
      { id: '850-gold', name: '850W 80+ Gold · modular', price: 11900, watts: 850 },
      { id: '1000-gold', name: '1000W 80+ Gold · modular', price: 17900, watts: 1000 }
    ],
    pcCase: [
      { id: 'airflow', name: 'Airflow mid-tower · mesh front', price: 5900, theme: '#52e2c0' },
      { id: 'panorama', name: 'Panoramic mid-tower · glass sides', price: 8900, theme: '#56a7ff' },
      { id: 'studio', name: 'Quiet studio mid-tower · muted finish', price: 7900, theme: '#b89cff' }
    ],
    cooler: [
      { id: 'tower', name: 'Dual-tower air cooler', price: 4900, watts: 8 },
      { id: 'aio-240', name: '240mm liquid cooler', price: 8900, watts: 18 },
      { id: 'aio-360', name: '360mm liquid cooler', price: 12900, watts: 22 }
    ]
  };
  const presets = {
    gaming: { label: '1440p gaming build', cpu: 'r7-9700x', board: 'b650', gpu: 'rtx-5070', ram: '32-ddr5', storage: '2tb-gen4', psu: '850-gold', pcCase: 'airflow', cooler: 'aio-240' },
    creator: { label: 'Editing & 3D creator build', cpu: 'r9-9900x', board: 'b850', gpu: 'rtx-5070', ram: '64-ddr5', storage: '2tb-gen4', psu: '850-gold', pcCase: 'panorama', cooler: 'aio-360' },
    simulation: { label: 'Simulation & CAD build', cpu: 'i7-14700f', board: 'z790', gpu: 'rtx-5080', ram: '64-ddr5', storage: '2tb-gen5', psu: '1000-gold', pcCase: 'studio', cooler: 'aio-360' },
    office: { label: 'Office & development build', cpu: 'r5-7600', board: 'a620', gpu: 'integrated', ram: '32-ddr5', storage: '1tb-gen4', psu: '650-bronze', pcCase: 'studio', cooler: 'tower' },
    custom: { label: 'Custom configuration' }
  };
  const labels = { cpu: 'Processor', board: 'Motherboard', gpu: 'Graphics', ram: 'Memory', storage: 'Storage', psu: 'Power supply', pcCase: 'Case', cooler: 'CPU cooling' };
  const controlIds = { cpu: 'cpuSelect', board: 'boardSelect', gpu: 'gpuSelect', ram: 'ramSelect', storage: 'storageSelect', psu: 'psuSelect', pcCase: 'caseSelect', cooler: 'coolerSelect' };
  const controls = Object.fromEntries(Object.entries(controlIds).map(([key, id]) => [key, document.getElementById(id)]));
  const assembly = 2500;
  let preset = 'gaming';
  let yaw = -20;
  let pitch = 3;

  function item(key, id) { return parts[key].find(option => option.id === id); }
  function filteredParts(key) {
    if (key === 'board') return parts.board.filter(option => option.socket === item('cpu', controls.cpu.value).socket);
    return parts[key];
  }
  function fillSelect(key, preferred) {
    const select = controls[key];
    const choices = filteredParts(key);
    select.innerHTML = choices.map(option => `<option value="${option.id}">${option.name} · ${option.price ? money(option.price) : 'included'}</option>`).join('');
    select.value = choices.some(option => option.id === preferred) ? preferred : choices[0].id;
  }
  function current() { return Object.fromEntries(Object.keys(labels).map(key => [key, item(key, controls[key].value)])); }
  function wattage(build) { return build.cpu.watts + build.board.watts + build.gpu.watts + build.cooler.watts + 80; }
  function recommendedPsu(watts) { return parts.psu.find(option => option.watts >= Math.ceil(watts * 1.35 / 50) * 50) || parts.psu.at(-1); }
  function updatePreview(build) {
    const caseData = build.pcCase;
    const color = caseData.theme;
    const scene = document.getElementById('sceneStage');
    scene.style.setProperty('--build-glow', color);
    document.getElementById('pcCase').style.setProperty('--build-glow', color);
    document.getElementById('sceneCpuName').textContent = build.cpu.id.startsWith('r') ? 'RYZEN' : 'INTEL';
    document.getElementById('sceneGpuName').textContent = build.gpu.label || 'Integrated graphics';
    document.getElementById('scenePresetLabel').textContent = presets[preset].label;
    document.getElementById('pcCase').setAttribute('aria-label', `Illustrative 3D case view for ${presets[preset].label}, with ${build.gpu.label || 'integrated graphics'}. Selected components may look different from this preview.`);
  }
  function update() {
    const build = current();
    const draw = wattage(build);
    const recommended = recommendedPsu(draw);
    const enoughPower = build.psu.watts >= draw * 1.15;
    const total = Object.values(build).reduce((sum, part) => sum + part.price, assembly);
    document.getElementById('totalPrice').textContent = money(total);
    document.getElementById('powerValue').textContent = `~${draw} W`;
    document.getElementById('powerBar').style.width = `${Math.min(100, draw / build.psu.watts * 100)}%`;
    const powerMeter = document.querySelector('.power-meter');
    powerMeter.classList.toggle('warning', !enoughPower);
    document.getElementById('powerHint').textContent = enoughPower ? `Power headroom looks reasonable. ${recommended.name} is the suggested minimum.` : `This supply is tight for this build. Consider ${recommended.name}.`;
    document.getElementById('psuHint').textContent = enoughPower ? `${build.psu.watts}W capacity · estimated draw ${draw}W` : `Estimated draw ${draw}W. CCTech recommends at least ${recommended.watts}W.`;
    document.getElementById('cpuHint').textContent = `${build.cpu.socket} platform · ${build.cpu.watts}W planning load`;
    document.getElementById('boardHint').textContent = `${build.board.socket} socket · DDR5 memory`;
    document.getElementById('gpuHint').textContent = `${build.gpu.watts}W planning load${build.gpu.id === 'integrated' ? ' · uses processor graphics' : ''}`;
    document.getElementById('ramHint').textContent = `${build.ram.capacity}GB DDR5 · dual-channel kit`;
    document.getElementById('storageHint').textContent = 'NVMe M.2 drive · motherboard slot fit to be checked';
    document.getElementById('caseHint').textContent = 'CCTech confirms graphics card and cooler clearance';
    document.getElementById('coolerHint').textContent = `${build.cooler.watts}W estimated load · mount fit to be checked`;
    document.getElementById('buildList').innerHTML = Object.keys(labels).map(key => `<li><span>${labels[key]} · ${build[key].name}</span><strong>${build[key].price ? money(build[key].price) : 'Included'}</strong></li>`).join('');
    const rows = Object.keys(labels).map(key => `${labels[key]}: ${build[key].name} — ${build[key].price ? money(build[key].price) : 'included'}`).join('\n');
    const message = `Hi CCTech, please quote this custom PC build:\n\nUse case: ${presets[preset].label}\n${rows}\nAssembly and validation: ${money(assembly)}\nIndicative estimate: ${money(total)}\nEstimated system draw: about ${draw}W\n\nPlease confirm exact brands, stock, compatibility, final price and delivery options.`;
    document.getElementById('quoteButton').href = `https://wa.me/916364253615?text=${encodeURIComponent(message)}`;
    updatePreview(build);
  }
  function choosePreset(name) {
    if (!presets[name]) return;
    preset = name;
    document.querySelectorAll('.preset-card').forEach(button => {
      const active = button.dataset.preset === preset;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const selection = presets[preset];
    for (const key of Object.keys(labels)) {
      if (key === 'board') fillSelect(key, selection.board);
      else fillSelect(key, selection[key]);
    }
    update();
  }
  function rotateBy(amount) {
    yaw += amount;
    document.getElementById('pcCase').style.setProperty('--yaw', `${yaw}deg`);
  }

  for (const key of Object.keys(labels)) fillSelect(key, presets.gaming[key]);
  document.querySelectorAll('.preset-card').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
    button.addEventListener('click', () => choosePreset(button.dataset.preset));
  });
  Object.values(controls).forEach(select => select.addEventListener('change', () => {
    if (select === controls.cpu) fillSelect('board', controls.board.value);
    preset = 'custom';
    document.querySelectorAll('.preset-card').forEach(button => {
      button.classList.remove('selected');
      button.setAttribute('aria-pressed', 'false');
    });
    update();
  }));
  document.getElementById('rotateLeft').addEventListener('click', () => rotateBy(-22));
  document.getElementById('rotateRight').addEventListener('click', () => rotateBy(22));
  document.getElementById('resetPreview').addEventListener('click', () => {
    yaw = -20; pitch = 3;
    const pc = document.getElementById('pcCase');
    pc.style.setProperty('--yaw', `${yaw}deg`);
    pc.style.setProperty('--pitch', `${pitch}deg`);
  });
  const pcCase = document.getElementById('pcCase');
  let drag = null;
  pcCase.addEventListener('pointerdown', event => { drag = { x: event.clientX, y: event.clientY, yaw, pitch }; pcCase.setPointerCapture(event.pointerId); });
  pcCase.addEventListener('pointermove', event => {
    if (!drag) return;
    yaw = drag.yaw + (event.clientX - drag.x) * .7;
    pitch = Math.max(-12, Math.min(15, drag.pitch - (event.clientY - drag.y) * .45));
    pcCase.style.setProperty('--yaw', `${yaw}deg`);
    pcCase.style.setProperty('--pitch', `${pitch}deg`);
  });
  pcCase.addEventListener('pointerup', () => { drag = null; });
  pcCase.addEventListener('pointercancel', () => { drag = null; });
  document.getElementById('year').textContent = new Date().getFullYear();
  update();
})();
