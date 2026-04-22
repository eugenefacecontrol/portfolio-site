const nodes = [
  {
    id: 'quality',
    label: 'Quality systems',
    group: 'core',
    x: 450,
    y: 260,
    r: 18,
    color: '#7dd3fc',
    description:
      'The center of the portfolio: automation, CI feedback, environment awareness, and practical delivery confidence.',
  },
  {
    id: 'playwright',
    label: 'Playwright',
    group: 'skills',
    x: 270,
    y: 120,
    r: 12,
    color: '#86efac',
    description: 'UI automation for fast and reliable browser-level validation.',
  },
  {
    id: 'selenium',
    label: 'Selenium',
    group: 'skills',
    x: 180,
    y: 220,
    r: 11,
    color: '#86efac',
    description: 'Enterprise automation background across mature regression suites.',
  },
  {
    id: 'flaui',
    label: 'FlaUI',
    group: 'skills',
    x: 235,
    y: 345,
    r: 11,
    color: '#86efac',
    description: 'Windows UI automation for desktop application workflows.',
  },
  {
    id: 'api',
    label: 'API automation',
    group: 'skills',
    x: 320,
    y: 420,
    r: 13,
    color: '#86efac',
    description: 'Postman/Newman driven API validation integrated into CI pipelines.',
  },
  {
    id: 'csharp',
    label: 'C#',
    group: 'tools',
    x: 535,
    y: 100,
    r: 12,
    color: '#a78bfa',
    description: 'Primary language for automation and tooling.',
  },
  {
    id: 'ts',
    label: 'TypeScript',
    group: 'tools',
    x: 650,
    y: 150,
    r: 12,
    color: '#a78bfa',
    description: 'Used for Playwright and lightweight automation interfaces.',
  },
  {
    id: 'powershell',
    label: 'PowerShell',
    group: 'tools',
    x: 665,
    y: 360,
    r: 12,
    color: '#a78bfa',
    description: 'Advanced scripting for infra automation, orchestration, and environments.',
  },
  {
    id: 'azure',
    label: 'Azure DevOps',
    group: 'companies',
    x: 585,
    y: 455,
    r: 13,
    color: '#f9a8d4',
    description: 'Pipeline orchestration, builds, deployments, and release automation.',
  },
  {
    id: 'teamcity',
    label: 'TeamCity',
    group: 'companies',
    x: 430,
    y: 500,
    r: 12,
    color: '#f9a8d4',
    description: 'Guarded checks, ownership, and signal optimization at Definely.',
  },
  {
    id: 'docker',
    label: 'Docker/K8s',
    group: 'tools',
    x: 760,
    y: 280,
    r: 12,
    color: '#a78bfa',
    description: 'Support for scalable environments and internal test services.',
  },
  {
    id: 'definely',
    label: 'Definely',
    group: 'companies',
    x: 390,
    y: 60,
    r: 13,
    color: '#f9a8d4',
    description:
      'UI + API automation ownership, TeamCity signal cleanup, runtime reduction, and Slack reporting.',
  },
  {
    id: 'leapwork',
    label: 'Leapwork',
    group: 'companies',
    x: 785,
    y: 120,
    r: 13,
    color: '#f9a8d4',
    description:
      'Infra automation, reproducible environments, PowerShell tooling, Docker/Kubernetes support, and release workflows.',
  },
  {
    id: 'epam',
    label: 'EPAM',
    group: 'companies',
    x: 110,
    y: 100,
    r: 11,
    color: '#f9a8d4',
    description: 'Foundation in enterprise automation with Selenium, Jenkins, and .NET.',
  },
  {
    id: 'observability',
    label: 'Observability',
    group: 'skills',
    x: 120,
    y: 410,
    r: 11,
    color: '#86efac',
    description: 'Grafana, Prometheus, Azure Monitoring, Wireshark, and debugging-first habits.',
  },
  {
    id: 'delivery',
    label: 'Delivery confidence',
    group: 'core',
    x: 515,
    y: 265,
    r: 14,
    color: '#7dd3fc',
    description: 'The outcome: faster validation, less noise, and clearer ownership in release workflows.',
  },
];

const edges = [
  ['quality', 'playwright'],
  ['quality', 'selenium'],
  ['quality', 'flaui'],
  ['quality', 'api'],
  ['quality', 'observability'],
  ['quality', 'delivery'],
  ['delivery', 'teamcity'],
  ['delivery', 'azure'],
  ['playwright', 'ts'],
  ['selenium', 'csharp'],
  ['flaui', 'csharp'],
  ['api', 'azure'],
  ['api', 'powershell'],
  ['powershell', 'azure'],
  ['powershell', 'leapwork'],
  ['docker', 'leapwork'],
  ['teamcity', 'definely'],
  ['definely', 'playwright'],
  ['definely', 'api'],
  ['leapwork', 'azure'],
  ['epam', 'selenium'],
  ['epam', 'csharp'],
  ['observability', 'leapwork'],
  ['observability', 'definely'],
  ['docker', 'quality'],
];

const svg = document.getElementById('graph-svg');
const panel = document.getElementById('graph-panel');
const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));

const adjacency = new Map();
nodes.forEach((node) => adjacency.set(node.id, new Set()));
edges.forEach(([a, b]) => {
  adjacency.get(a).add(b);
  adjacency.get(b).add(a);
});

function createSvgEl(name, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function renderGraph(filter = 'all') {
  svg.innerHTML = '';
  const visibleNodes = nodes.filter((node) => {
    if (filter === 'all') return true;
    return node.group === filter || node.group === 'core';
  });
  const visibleIds = new Set(visibleNodes.map((node) => node.id));

  edges
    .filter(([a, b]) => visibleIds.has(a) && visibleIds.has(b))
    .forEach(([a, b]) => {
      const from = nodes.find((node) => node.id === a);
      const to = nodes.find((node) => node.id === b);
      const line = createSvgEl('line', {
        x1: from.x,
        y1: from.y,
        x2: to.x,
        y2: to.y,
        class: 'edge',
        'data-from': a,
        'data-to': b,
      });
      svg.appendChild(line);
    });

  visibleNodes.forEach((node) => {
    const group = createSvgEl('g', {
      class: 'node',
      tabindex: '0',
      role: 'button',
      'aria-label': node.label,
      'data-id': node.id,
      'data-group': node.group,
      transform: `translate(${node.x}, ${node.y})`,
    });

    const halo = createSvgEl('circle', {
      r: node.r + 10,
      fill: `${node.color}14`,
      stroke: 'none',
    });
    const circle = createSvgEl('circle', {
      r: node.r,
      fill: node.color,
      stroke: `${node.color}`,
      'stroke-opacity': '0.7',
    });
    const text = createSvgEl('text', {
      x: node.r + 10,
      y: 4,
    });
    text.textContent = node.label;

    group.appendChild(halo);
    group.appendChild(circle);
    group.appendChild(text);

    group.addEventListener('click', () => highlightNode(node.id, filter));
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        highlightNode(node.id, filter);
      }
    });

    svg.appendChild(group);
  });
}

function highlightNode(nodeId, filter = 'all') {
  const visibleNodes = nodes.filter((node) => {
    if (filter === 'all') return true;
    return node.group === filter || node.group === 'core';
  });
  const visibleIds = new Set(visibleNodes.map((node) => node.id));
  const related = new Set([nodeId, ...adjacency.get(nodeId)]);

  svg.querySelectorAll('.node').forEach((nodeEl) => {
    const id = nodeEl.getAttribute('data-id');
    const isVisible = visibleIds.has(id);
    const isRelated = related.has(id);
    nodeEl.classList.toggle('active', id === nodeId);
    nodeEl.classList.toggle('dimmed', isVisible && !isRelated);
  });

  svg.querySelectorAll('.edge').forEach((edgeEl) => {
    const from = edgeEl.getAttribute('data-from');
    const to = edgeEl.getAttribute('data-to');
    const isRelated = from === nodeId || to === nodeId || (related.has(from) && related.has(to));
    edgeEl.classList.toggle('dimmed', !isRelated);
  });

  const node = nodes.find((entry) => entry.id === nodeId);
  const connected = Array.from(adjacency.get(nodeId))
    .map((id) => nodes.find((entry) => entry.id === id)?.label)
    .filter(Boolean)
    .join(' · ');

  panel.innerHTML = `
    <p class="graph-panel-label">Selected node</p>
    <h3>${node.label}</h3>
    <p>${node.description}</p>
    <p><strong>Connected to:</strong> ${connected || '—'}</p>
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    filterButtons.forEach((entry) => entry.classList.remove('active'));
    button.classList.add('active');
    renderGraph(filter);
    highlightNode('quality', filter);
  });
});

renderGraph('all');
highlightNode('quality', 'all');
