export interface TriviaQuestion {
  id: string;
  category: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  correctIndices?: number[];
  explanation: string;
  points: number;
}

export const DEFAULT_TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'q1',
    category: '🎅 Santa’s Hybrid Identity',
    question:
      'Santa’s cookie-baking servers in Lapland need a secret-free Managed Identity token so the Grinch can’t steal credentials from under the tree. Which local Arc agent service hands out tokens like candy canes?',
    codeSnippet: 'systemctl status ______ # 🎄 Running on NorthPole-Linux-01',
    options: [
      'himds (Hybrid Instance Metadata Service)',
      'elfds (Elf Local Frosting Daemon)',
      'kringle-auth-proxy (Ho-Ho-OAuth)',
      'reindeer-sts (Sleigh Token Service)',
    ],
    correctIndex: 0,
    explanation:
      '🎅 Ho-Ho-HIMDS! The Hybrid Instance Metadata Service runs locally on every Arc-enabled server to issue Managed Identity tokens and metadata—zero passwords stuffed in stockings!',
    points: 1000,
  },
  {
    id: 'q2',
    category: '🎬 Ultimate Holiday Cinema',
    question: 'What is the best Christmas movie of all time?',
    options: [
      'The Nightmare Before Christmas',
      'The Nightmare Before Christmas',
      'The Nightmare Before Christmas',
      'The Nightmare Before Christmas',
    ],
    correctIndex: 0,
    correctIndices: [0, 1, 2, 3],
    explanation:
      '🎃🎅 "What’s this? What’s this?!" Jack Skellington takes the crown—every single option is 100% correct!',
    points: 1000,
  },
  {
    id: 'q3',
    category: '🎶 Classic Christmas Carols',
    question: 'In "The Twelve Days of Christmas", what is given on the seventh day?',
    options: [
      'Seven geese a-laying',
      'Seven swans a-swimming',
      'Seven lords a-leaping',
      'Seven pipers piping',
    ],
    correctIndex: 1,
    explanation:
      '🦢 On the seventh day of Christmas, my true love gave to me: seven swans a-swimming (six geese a-laying is day 6, and ten lords a-leaping is day 10)!',
    points: 1000,
  },
  {
    id: 'q4',
    category: '☕ Eggnog Spill in the Server Room',
    question:
      'Uh oh! Hermey the Elf spilled hot peppermint eggnog on `toy-factory-sql-01` and stopped the Arc agent for 20 minutes. What status does the Azure Portal show after an Arc server misses heartbeats for ~15+ minutes?',
    options: [
      'Frostbitten 🥶',
      'HibernateTillSpring 🐻‍❄️',
      'Disconnected 🔌',
      'OnTheNaughtyList 📜',
    ],
    correctIndex: 2,
    explanation:
      '⏰ Arc agents send a heartbeat every 5 minutes. Miss ~3 heartbeats (~15 minutes) because of an eggnog incident and HCRP marks the machine `Disconnected`!',
    points: 1000,
  },
  {
    id: 'q5',
    category: '📖 Victorian Christmas Classics',
    question: 'In Charles Dickens’s "A Christmas Carol", what is Scrooge’s first name?',
    options: [
      'Ezekiel',
      'Ebenezer',
      'Cornelius',
      'Barnaby',
    ],
    correctIndex: 1,
    explanation:
      '🎩 "Bah! Humbug!" Ebenezer Scrooge is the iconic protagonist of Charles Dickens’s 1843 novella A Christmas Carol.',
    points: 1000,
  },
  {
    id: 'q6',
    category: '🧝‍♂️ Elf-On-Call Sev-1 Joke Round',
    question:
      'JOKE TIME: Why did the on-call Reindeer SRE refuse to log in to 500 Linux VMs on Christmas Eve to install a security monitoring script?',
    options: [
      'Because Azure Arc VM Extensions (`azcmagent` extension manager) deployed it across all 500 servers while he drank hot cocoa!',
      'Because hooves can’t type `sudo` without hitting Caps Lock',
      'Because Rudolph’s red nose kept triggering the datacenter fire suppression system',
      'Because Santa’s SLA only guarantees 99.9% toy delivery on leap years',
    ],
    correctIndex: 0,
    explanation:
      '☕ Work smarter, not harder! Azure Arc VM Extensions let you deploy post-deployment scripts, AMA monitoring, and Defender across your whole hybrid fleet without SSH-ing on Christmas Eve.',
    points: 1000,
  },
  {
    id: 'q7',
    category: '✨ Trim the Tree History',
    question: 'What Christmas decoration was originally made using strands of real silver?',
    options: [
      'Candy canes',
      'Glass baubles',
      'Tinsel',
      'Popcorn garlands',
    ],
    correctIndex: 2,
    explanation:
      '✨ Invented in Nuremberg, Germany around 1610, tinsel was originally made by hammering and shredding real silver into thin sparkling strips to reflect candlelight on Christmas trees!',
    points: 1000,
  },
  {
    id: 'q8',
    category: '🦌 Firewall Down the Chimney',
    question:
      'Buddy the Elf is locked out by the North Pole SecOps firewall! Santa says: "No inbound chimney ports allowed!" Which single outbound port does `azcmagent` use to phone home to Azure?',
    codeSnippet: 'azcmagent check --location northpole-east # ❄️ Checking sleigh routes...',
    options: [
      'TCP 22 (SSH over Jingle Bells)',
      'TCP 443 (HTTPS)',
      'UDP 1225 (XMAS-Chimney-Tunnel)',
      'TCP 3389 (RDP into Mrs. Claus’s iPad)',
    ],
    correctIndex: 1,
    explanation:
      '🎄 No chimney holes needed! All Azure Connected Machine Agent traffic rides outbound TCP 443 (HTTPS)—even through Azure Arc Gateway or ExpressRoute private peering.',
    points: 1000,
  },
  {
    id: 'q9',
    category: '🎤 90s Holiday Megahits',
    question: 'Which singer released "All I Want for Christmas Is You" in 1994?',
    options: [
      'Whitney Houston',
      'Celine Dion',
      'Mariah Carey',
      'Christina Aguilera',
    ],
    correctIndex: 2,
    explanation:
      '🎤 Mariah Carey released "All I Want for Christmas Is You" on her 1994 album Merry Christmas—and she defrosts every November 1st!',
    points: 1000,
  },
  {
    id: 'q10',
    category: '🎄 Deck the Pods with `connectedk8s`',
    question:
      'Why did the Kubernetes elf run `az connectedk8s connect` on Christmas morning? To see all the shiny Arc agents unwrap themselves inside WHICH default Kubernetes namespace?',
    codeSnippet: 'kubectl get pods -n __________ # 🎁 Unwrapping cluster agents...',
    options: [
      'kube-mistletoe-system',
      'azure-arc',
      'santa-control-plane',
      'north-pole-gitops',
    ],
    correctIndex: 1,
    explanation:
      '🎄 The `azure-arc` namespace is where `config-agent`, `clusterconnect-agent`, `extension-manager`, and `kube-aad-proxy` hang their stockings!',
    points: 1000,
  },
  {
    id: 'q11',
    category: '🥛 Festive Holiday Sips',
    question:
      'Which Christmas beverage is traditionally made with eggs, milk or cream, sugar, and often alcohol?',
    options: [
      'Eggnog',
      'Mulled wine (Glühwein)',
      'Hot buttered rum',
      'Wassail',
    ],
    correctIndex: 0,
    explanation:
      '🥛 Eggnog (evolving from the medieval British "posset") combines eggs, milk/cream, sugar, nutmeg, and optionally rum, bourbon, or brandy!',
    points: 1000,
  },
  {
    id: 'q12',
    category: '🐧 Tux the Penguin’s Log Hunt',
    question:
      'Dasher and Dancer are debugging `azcmagent` on a frosty Linux box after a candy-cane kernel update. Where on the filesystem are the Connected Machine agent logs tucked away like hidden presents?',
    codeSnippet: 'ls -la ______________________ # 🔍 Searching for himds.log...',
    options: [
      '/var/opt/azcmagent/log/',
      '/etc/santa/naughty-or-nice.log',
      '/var/log/fruitcake-panic/',
      '/home/rudolph/red-nose-debug.txt',
    ],
    correctIndex: 0,
    explanation:
      '🐧 On Linux, `/var/opt/azcmagent/log/` holds `himds.log` and `azcmagent.log` (or run `azcmagent logs` to wrap them up in a neat holiday zip bundle)!',
    points: 1000,
  },
  {
    id: 'q13',
    category: '👻 Ghosts of Christmas Eve',
    question:
      'What are the names of the three ghosts who visit Scrooge after Jacob Marley?',
    options: [
      'The Ghosts of Christmas Morning, Christmas Eve, and New Year’s Day',
      'The Ghosts of Holiday Cheer, Winter Frost, and Midnight Bells',
      'The Ghosts of Christmas Past, Christmas Present, and Christmas Yet to Come',
      'The Ghosts of Yesterday, Today, and Tomorrow’s Ledger',
    ],
    correctIndex: 2,
    explanation:
      '👻 After his old partner Jacob Marley warns him, Scrooge is visited by the Ghost of Christmas Past, the Ghost of Christmas Present, and the Ghost of Christmas Yet to Come!',
    points: 1000,
  },
  {
    id: 'q14',
    category: '🚪 One Gateway to Rule the Sleigh',
    question:
      'The Grinch complained that opening dozens of firewall URLs for toy-factory servers took longer than untangling 10 miles of Christmas lights! When the team enables Azure Arc Gateway, roughly how many outbound endpoints do they need on the firewall allowlist?',
    options: [
      'About 7 endpoints (down from dozens!)',
      '12 Drummers Drumming + 11 Pipers Piping = 230 endpoints',
      'Zero—it sends packets via carrier penguin 🐧',
      '1,225 endpoints (one for every elf)',
    ],
    correctIndex: 0,
    explanation:
      '🎄 Fewer knots than Christmas lights! Azure Arc Gateway consolidates outbound firewall requirements from dozens of wildcard URLs down to ~7 endpoints.',
    points: 1000,
  },
  {
    id: 'q15',
    category: '🍪 Gingerbread GitOps Dad Joke',
    question:
      'JOKE TIME: What happens when a rogue Elf manually edits a production deployment with `kubectl edit` on an Arc-enabled Kubernetes cluster managed by Flux GitOps with drift correction enabled?',
    options: [
      'Flux spots the naughty drift, reconciles back to the Git repo’s desired state, and puts the Elf on the Read-Only RBAC list!',
      'The cluster bakes 10,000 gingerbread cookies in `/tmp`',
      'Santa’s sleigh makes a U-turn back to Redmond',
      'All YAML indentation is permanently converted to Comic Sans',
    ],
    correctIndex: 0,
    explanation:
      '🍪 Git is the single source of Christmas truth! The `microsoft.flux` Arc extension continuously reconciles cluster state with your Git repo and reverts unauthorized manual drift.',
    points: 1000,
  },
  {
    id: 'q16',
    category: '⚡ Holiday Lightning Finale',
    question:
      'FINAL BOSS JOKE: It’s -45°C at the North Pole! Which of these is tragically NOT a real `azcmagent` CLI command (even though every Arctic DRI wishes it were)?',
    codeSnippet: 'azcmagent <command> --with-marshmallows',
    options: [
      'azcmagent show',
      'azcmagent check',
      'azcmagent config',
      'azcmagent defrost-reindeer',
    ],
    correctIndex: 3,
    explanation:
      '🦌❄️ `azcmagent show`, `check`, `config`, and `logs` are 100% real—still waiting on PM approval to ship `azcmagent defrost-reindeer` in v1.71!',
    points: 1200,
  },
  {
    id: 'q17',
    category: '📜 The Naughty-or-Nice ARM Scroll',
    question:
      'Head Elf Bernard is writing a Bicep template to inventory every toy-making machine from the North Pole to Whoville. What is the real ARM Resource Provider type for an Azure Arc-enabled server?',
    codeSnippet: 'resource sleighServer "________________________/machines@2024-07-10" = {',
    options: [
      'Microsoft.SantaCompute',
      'Microsoft.HybridCompute',
      'Microsoft.JingleInfrastructure',
      'Microsoft.ElfOnTheShelf',
    ],
    correctIndex: 1,
    explanation:
      '🎁 `Microsoft.HybridCompute/machines` is the real ARM resource type that projects every non-Azure server into the Azure Resource Manager control plane!',
    points: 1000,
  },
  {
    id: 'q18',
    category: '🛷 Sleigh Flight Mode (Offline K8s)',
    question:
      'On Christmas Eve, Santa’s sleigh runs an Arc-enabled Kubernetes cluster at 40,000 feet and flies through a satellite dead zone over the Arctic Ocean! What happens when an elf tries to deploy an unapproved `coal-miner` pod while offline?',
    options: [
      'OPA Gatekeeper pods enforce Azure Policy locally and block the naughty pod!',
      'The cluster panics and converts all Reindeer CPU cores into fruitcake',
      'Santa has to manually SSH in using Morse code on Rudolph’s nose',
      'Flux automatically rolls the sleigh back to Windows 95',
    ],
    correctIndex: 0,
    explanation:
      '🦌 Even in mid-air dead zones, OPA Gatekeeper runs locally inside the cluster and keeps enforcing Azure Policy admission rules until sleigh Wi-Fi reconnects!',
    points: 1000,
  },
  {
    id: 'q19',
    category: '🏔️ Mrs. Claus’s Custom Igloo Region',
    question:
      'Mrs. Claus says: "East US 2 is too warm! I want to deploy Azure Container Apps and SQL Managed Instances directly onto our own snow-cooled North Pole Kubernetes cluster!" Which Arc feature turns her cluster into a targetable Azure location?',
    options: [
      'Custom Locations (Microsoft.ExtendedLocation)',
      'Availability Igloos (Microsoft.FrozenZones)',
      'Azure Blizzard Regions',
      'Chimney-to-Cloud Teleportation',
    ],
    correctIndex: 0,
    explanation:
      '⛄ Custom Locations (`Microsoft.ExtendedLocation/customLocations`) lets you point Azure PaaS services right at your own Arc-enabled Kubernetes cluster as if it were an Azure region!',
    points: 1000,
  },
];

export interface AvatarRole {
  id: string;
  emoji: string;
  name: string;
  title: string;
  color: string;
}

export const ARC_AVATARS: AvatarRole[] = [
  { id: 'rudolph', emoji: '🦌', name: 'Rudolph', title: 'Principal HCRP Architect', color: '#ef4444' },
  { id: 'frosty', emoji: '⛄', name: 'Frosty', title: 'Cluster Extension Lead', color: '#38bdf8' },
  { id: 'elf-sre', emoji: '🧝', name: 'Jingle', title: 'Resource Bridge SRE', color: '#10b981' },
  { id: 'santa-dri', emoji: '🎅', name: 'Nick', title: 'Connected Machine DRI', color: '#f97316' },
  { id: 'penguin', emoji: '🐧', name: 'Tux-Arc', title: 'Linux Agent Maintainer', color: '#a855f7' },
  { id: 'polar-bear', emoji: '🐻‍❄️', name: 'Borealis', title: 'Custom Locations PM', color: '#eab308' },
  { id: 'gingerbread', emoji: '🍪', name: 'Snap', title: 'Gatekeeper Policy Ninja', color: '#ec4899' },
  { id: 'snowman-sec', emoji: '🎄', name: 'Evergreen', title: 'HIMDS Identity Guardian', color: '#14b8a6' },
  { id: 'nutcracker', emoji: '💂', name: 'Krampus', title: 'Arc Chaos Engineer', color: '#6366f1' },
  { id: 'holly-bell', emoji: '🔔', name: 'Holly', title: 'Sleigh Fleet Telemetry Lead', color: '#0d9488' },
];
