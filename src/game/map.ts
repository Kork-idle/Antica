import { CONFIG, Direction, MonsterKey, ZoneId } from './config';

export type TileKind = 'sand' | 'grass' | 'stone' | 'carpet' | 'wall' | 'ice' | 'pit' | 'ice_wall' | 'earth_wall';
export type PropKind = 'palm' | 'rock' | 'stairs' | 'brazier' | 'grate';

export interface MapProp {
  kind: PropKind;
  x: number;
  y: number;
  blocking: boolean;
}

export interface NpcEntity {
  id: string;
  name: string;
  role: 'shop' | 'forge' | 'sage';
  title: string;
  x: number;
  y: number;
  sprite: 'npc_teal' | 'npc_gold' | 'npc_emerald';
  dir: Direction;
}

export interface SpawnPoint {
  id: string;
  type: MonsterKey;
  x: number;
  y: number;
  isSubBoss?: boolean;
}

export interface GeneratedZoneMap {
  zoneId: ZoneId;
  floor: 0 | 1;
  width: number;
  height: number;
  grid: TileKind[][];
  props: MapProp[];
  torches: Array<{ x: number; y: number }>;
  npcs: NpcEntity[];
  spawnPoints: SpawnPoint[];
  entryPoint: { x: number; y: number };
  stairsPoint: { x: number; y: number } | null;
}

const W = CONFIG.mapWidth;
const H = CONFIG.mapHeight;

let currentMap: GeneratedZoneMap | null = null;

function createBlankGrid(fill: TileKind): TileKind[][] {
  return Array.from({ length: H }, () => Array.from({ length: W }, () => fill));
}

function setRect(grid: TileKind[][], x1: number, y1: number, x2: number, y2: number, tile: TileKind) {
  for (let y = Math.max(0, y1); y <= Math.min(H - 1, y2); y++) {
    for (let x = Math.max(0, x1); x <= Math.min(W - 1, x2); x++) {
      grid[y][x] = tile;
    }
  }
}

export const WorldMap = {
  W,
  H,

  get active(): GeneratedZoneMap {
    if (!currentMap) {
      currentMap = this.generateZoneMap('oasis', 0);
    }
    return currentMap;
  },

  loadZone(zoneId: ZoneId, floor: 0 | 1): GeneratedZoneMap {
    currentMap = this.generateZoneMap(zoneId, floor);
    return currentMap;
  },

  generateZoneMap(zoneId: ZoneId, floor: 0 | 1): GeneratedZoneMap {
    const def = CONFIG.zones[zoneId];
    const baseTile: TileKind =
      def.floorTheme === 'ice'
        ? 'ice'
        : def.floorTheme === 'grass'
          ? 'grass'
          : def.floorTheme === 'sand'
            ? 'sand'
            : 'stone';
    const grid = createBlankGrid(baseTile);
    const props: MapProp[] = [];
    const torches: Array<{ x: number; y: number }> = [];
    const npcs: NpcEntity[] = [];
    const spawnPoints: SpawnPoint[] = [];
    let entryPoint = { x: 12, y: 11 };
    let stairsPoint: { x: number; y: number } | null = null;

    // Bordas externas
    for (let x = 0; x < W; x++) {
      grid[0][x] = 'wall';
      grid[H - 1][x] = 'wall';
    }
    for (let y = 0; y < H; y++) {
      grid[y][0] = 'wall';
      grid[y][W - 1] = 'wall';
    }

    if (zoneId === 'town') {
      // Santuário de Aethel — Hub seguro inspirado na Cidade Inicial
      setRect(grid, 1, 1, W - 2, H - 2, 'stone');
      // Jardim lateral direito
      setRect(grid, 17, 1, W - 2, 11, 'grass');

      // Paredes do Salão do Templo e Forja (parte inferior)
      for (let x = 2; x <= 23; x++) {
        grid[13][x] = 'wall';
      }
      grid[13][5] = 'stone';
      grid[13][6] = 'stone';
      grid[13][14] = 'stone';
      grid[13][15] = 'stone';
      grid[13][20] = 'stone';

      for (let y = 13; y <= 18; y++) {
        grid[y][2] = 'wall';
        grid[y][10] = 'wall';
        grid[y][17] = 'wall';
        grid[y][23] = 'wall';
      }
      grid[16][10] = 'stone';
      grid[16][17] = 'stone';

      // Tapete vermelho do santuário
      setRect(grid, 4, 14, 8, 17, 'carpet');
      setRect(grid, 12, 14, 15, 17, 'carpet');

      // Tochas clássicas do santuário
      torches.push(
        { x: 3, y: 14 },
        { x: 9, y: 14 },
        { x: 11, y: 14 },
        { x: 16, y: 14 },
        { x: 18, y: 14 },
        { x: 22, y: 14 },
        { x: 11, y: 8 },
      );

      // Árvores / pedras decorativas no jardim
      props.push(
        { kind: 'palm', x: 20, y: 4, blocking: true },
        { kind: 'palm', x: 22, y: 7, blocking: true },
        { kind: 'rock', x: 19, y: 9, blocking: true },
      );

      // NPCs interativos
      npcs.push(
        {
          id: 'npc_anselmo',
          name: 'Irmão Anselmo',
          role: 'sage',
          title: 'Tarefas & Ranking',
          x: 6,
          y: 16,
          sprite: 'npc_teal',
          dir: 'up',
        },
        {
          id: 'npc_livia',
          name: 'Boticária Lívia',
          role: 'shop',
          title: 'Poções & Market',
          x: 13,
          y: 16,
          sprite: 'npc_emerald',
          dir: 'up',
        },
        {
          id: 'npc_baltazar',
          name: 'Mestre Baltazar',
          role: 'forge',
          title: 'Forja & Equipamentos',
          x: 20,
          y: 16,
          sprite: 'npc_gold',
          dir: 'up',
        },
      );

      // Bonecos de Treino AFK (Arena superior esquerda)
      spawnPoints.push(
        { id: 'town_dummy_1', type: 'dummy', x: 5, y: 4 },
        { id: 'town_dummy_2', type: 'dummy', x: 8, y: 4 },
        { id: 'town_dummy_3', type: 'dummy', x: 5, y: 7 },
        { id: 'town_dummy_4', type: 'dummy', x: 8, y: 7 },
      );

      entryPoint = { x: 12, y: 11 };
    } else if (zoneId === 'meadow') {
      setRect(grid, 1, 1, W - 2, H - 2, 'grass');
      // Trilhas de pedra e afloramentos rochosos
      setRect(grid, 10, 8, 15, 11, 'stone');
      const rocks = [
        [5, 4], [6, 4], [18, 5], [19, 5], [7, 14], [17, 14], [18, 14],
      ];
      for (const [rx, ry] of rocks) {
        props.push({ kind: 'rock', x: rx, y: ry, blocking: true });
      }
      props.push(
        { kind: 'palm', x: 4, y: 12, blocking: true },
        { kind: 'palm', x: 21, y: 10, blocking: true },
      );

      stairsPoint = { x: 22, y: 4 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[4, 5], [8, 4], [15, 4], [20, 7], [5, 15], [10, 16], [16, 16], [21, 15]]
        : [[4, 4], [8, 5], [13, 4], [18, 5], [22, 9], [4, 14], [9, 15], [14, 16], [20, 15], [16, 10]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `meadow_${floor}_${i}`,
          type: i % 3 === 2 ? 'rat' : 'tick',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'desert') {
      setRect(grid, 1, 1, W - 2, H - 2, 'sand');
      // Dunas rochosas e ruínas quebradas
      const walls = [
        [7, 5], [8, 5], [17, 5], [18, 5], [7, 13], [8, 13], [17, 14],
      ];
      for (const [wx, wy] of walls) grid[wy][wx] = 'wall';
      setRect(grid, 10, 9, 14, 11, 'stone');
      props.push(
        { kind: 'rock', x: 5, y: 9, blocking: true },
        { kind: 'rock', x: 20, y: 10, blocking: true },
        { kind: 'palm', x: 11, y: 5, blocking: true },
      );
      torches.push({ x: 10, y: 9 }, { x: 14, y: 9 });

      stairsPoint = { x: 22, y: 15 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[4, 4], [14, 4], [21, 5], [5, 15], [12, 16], [19, 16], [21, 12], [6, 10]]
        : [[4, 4], [10, 4], [15, 4], [21, 6], [4, 14], [10, 16], [15, 16], [20, 13], [18, 9], [6, 8]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `desert_${floor}_${i}`,
          type: floor === 1 && i === spCoords.length - 1 ? 'dragon' : i === 2 && floor === 0 ? 'rat' : 'scorpion',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'oasis') {
      // Oásis Seco (inspirado na screenshot 1 — paredão diagonal de pedra + areia dourada + palmeiras + escada)
      setRect(grid, 1, 1, W - 2, H - 2, 'sand');

      // Paredão rochoso diagonal à esquerda
      for (let y = 1; y < H - 1; y++) {
        const ridgeX = Math.max(2, Math.min(8, Math.floor(8 - y * 0.28)));
        for (let x = 1; x <= ridgeX; x++) {
          grid[y][x] = x === ridgeX ? 'wall' : 'stone';
        }
      }
      // Ilha rochosa inferior direita
      setRect(grid, 18, 13, 23, 17, 'stone');
      grid[14][19] = 'wall';
      grid[16][22] = 'wall';

      // Palmeira & Rochas perto da escada
      props.push(
        { kind: 'palm', x: 10, y: 6, blocking: true },
        { kind: 'palm', x: 12, y: 4, blocking: true },
        { kind: 'rock', x: 15, y: 7, blocking: true },
        { kind: 'rock', x: 19, y: 7, blocking: true },
        { kind: 'rock', x: 15, y: 15, blocking: true },
      );

      stairsPoint = { x: 17, y: 7 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[11, 8], [14, 9], [16, 10], [20, 5], [22, 9], [11, 14], [14, 13], [19, 12]]
        : [[10, 5], [14, 5], [21, 4], [22, 8], [13, 10], [16, 12], [10, 15], [14, 16], [21, 15], [17, 14]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `oasis_${floor}_${i}`,
          type: i === 2 || (floor === 1 && i === spCoords.length - 1) ? 'dragon' : i % 4 === 3 ? 'scorpion' : 'mantis',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'ruins') {
      setRect(grid, 1, 1, W - 2, H - 2, 'stone');
      setRect(grid, 4, 4, 9, 8, 'sand');
      setRect(grid, 16, 11, 21, 15, 'sand');
      const pillars = [
        [6, 5], [12, 4], [18, 5], [7, 13], [13, 14], [19, 13], [12, 9],
      ];
      for (const [px, py] of pillars) grid[py][px] = 'wall';
      torches.push({ x: 11, y: 5 }, { x: 14, y: 13 }, { x: 5, y: 11 });
      props.push(
        { kind: 'rock', x: 15, y: 5, blocking: true },
        { kind: 'rock', x: 9, y: 14, blocking: true },
      );

      stairsPoint = { x: 22, y: 4 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 10, y: 10 };

      const spCoords = floor === 0
        ? [[4, 4], [9, 4], [16, 4], [21, 8], [4, 15], [10, 16], [17, 16], [21, 15]]
        : [[3, 3], [8, 4], [15, 4], [20, 6], [22, 10], [4, 14], [9, 16], [15, 16], [21, 15], [14, 10]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `ruins_${floor}_${i}`,
          type: i % 4 === 3 ? 'mantis' : 'spider',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'gs_cave') {
      setRect(grid, 1, 1, W - 2, H - 2, 'stone');
      setRect(grid, 4, 4, 8, 8, 'sand');
      setRect(grid, 17, 11, 22, 16, 'sand');
      const rocks = [
        [6, 6], [19, 13], [15, 6], [9, 14], [20, 7],
      ];
      for (const [rx, ry] of rocks) {
        props.push({ kind: 'rock', x: rx, y: ry, blocking: true });
      }
      torches.push({ x: 10, y: 9 }, { x: 14, y: 9 }, { x: 6, y: 12 }, { x: 19, y: 5 });

      stairsPoint = { x: 22, y: 4 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[4, 5], [8, 4], [15, 4], [21, 8], [5, 15], [10, 16], [17, 16], [21, 14]]
        : [[3, 4], [8, 3], [14, 4], [19, 5], [22, 10], [4, 14], [9, 16], [15, 16], [21, 15], [15, 10]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `gs_cave_${floor}_${i}`,
          type: 'giant_spider',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'dl_cave') {
      setRect(grid, 1, 1, W - 2, H - 2, 'sand');
      setRect(grid, 1, 1, 3, H - 2, 'stone');
      setRect(grid, 22, 1, W - 2, H - 2, 'stone');
      setRect(grid, 10, 9, 14, 11, 'stone');
      const walls = [
        [7, 5], [8, 5], [17, 5], [18, 5], [7, 14], [8, 14], [17, 14], [18, 14],
      ];
      for (const [wx, wy] of walls) grid[wy][wx] = 'wall';
      props.push(
        { kind: 'rock', x: 5, y: 10, blocking: true },
        { kind: 'rock', x: 20, y: 10, blocking: true },
      );
      torches.push({ x: 10, y: 9 }, { x: 14, y: 9 }, { x: 10, y: 11 }, { x: 14, y: 11 });

      stairsPoint = { x: 22, y: 5 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[4, 4], [12, 4], [21, 4], [5, 15], [12, 16], [20, 16], [21, 12], [6, 8]]
        : [[4, 4], [10, 4], [15, 4], [21, 7], [4, 15], [10, 16], [15, 16], [20, 13], [18, 9], [6, 8]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `dl_cave_${floor}_${i}`,
          type: 'dragon_lord',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'demon_cave') {
      setRect(grid, 1, 1, W - 2, H - 2, 'stone');
      setRect(grid, 9, 8, 16, 12, 'carpet');
      const pillars = [
        [6, 4], [6, 15], [19, 4], [19, 15], [9, 5], [16, 5], [9, 15], [16, 15],
      ];
      for (const [px, py] of pillars) grid[py][px] = 'wall';
      torches.push(
        { x: 9, y: 8 }, { x: 16, y: 8 }, { x: 9, y: 12 }, { x: 16, y: 12 },
        { x: 4, y: 4 }, { x: 21, y: 4 }, { x: 4, y: 15 }, { x: 21, y: 15 },
      );

      stairsPoint = { x: 12, y: 3 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 14 };

      const spCoords = floor === 0
        ? [[4, 6], [8, 3], [17, 3], [22, 6], [4, 12], [8, 16], [17, 16], [22, 12]]
        : [[3, 4], [8, 3], [17, 3], [22, 5], [3, 12], [8, 16], [17, 16], [22, 14], [13, 6], [13, 16]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `demon_cave_${floor}_${i}`,
          type: 'demon',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else if (zoneId === 'gruta_norte') {
      // Gruta do Norte — Clone fiel da caverna glacial (piso de gelo fissurado, abismo de rocha escura,
      // bloco de gelo azulado no topo direito, parede terrosa com tocha no canto inferior direito e braseiro)
      setRect(grid, 1, 1, W - 2, H - 2, 'ice');

      // 1. Grande abismo escuro à esquerda cercado por borda de rocha escura arredondada (igual à foto)
      setRect(grid, 0, 4, 6, 14, 'pit');
      setRect(grid, 7, 6, 7, 12, 'pit');
      grid[4][6] = 'ice';
      grid[14][6] = 'ice';

      // 2. Estrutura de gelo cristalino azulado no topo direito com abertura à esquerda e abismo interno
      setRect(grid, 14, 2, 21, 7, 'ice_wall');
      setRect(grid, 15, 3, 20, 6, 'pit');
      // Abertura em formato C para a esquerda
      grid[4][14] = 'pit';
      grid[5][14] = 'pit';
      grid[4][15] = 'pit';
      grid[5][15] = 'pit';

      // 3. Parede terrosa no canto inferior direito com tocha montada
      setRect(grid, 22, 11, W - 1, H - 1, 'earth_wall');
      setRect(grid, 21, 13, 22, H - 1, 'earth_wall');
      setRect(grid, 20, 15, 21, H - 1, 'earth_wall');
      torches.push({ x: 20, y: 15 });

      // 4. Braseiro aceso no gelo + ralo de pedra + escada de andar
      props.push(
        { kind: 'brazier', x: 13, y: 8, blocking: true },
        { kind: 'grate', x: 7, y: 5, blocking: false },
      );

      stairsPoint = { x: 23, y: 3 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 10, y: 9 };

      const spCoords =
        floor === 0
          ? [[9, 12], [11, 12], [10, 14], [12, 14], [16, 10], [18, 13], [11, 4], [22, 7]]
          : [[8, 12], [11, 12], [10, 15], [13, 14], [17, 10], [19, 13], [11, 4], [22, 8], [16, 15], [13, 3]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `gruta_norte_${floor}_${i}`,
          type: floor === 1 && i === spCoords.length - 1 ? 'giant_spider' : 'skeleton',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    } else {
      // catacomb
      setRect(grid, 1, 1, W - 2, H - 2, 'stone');
      setRect(grid, 10, 8, 15, 11, 'carpet');
      const pillars = [
        [6, 4], [6, 14], [19, 4], [19, 14], [10, 5], [15, 5], [10, 14], [15, 14],
      ];
      for (const [px, py] of pillars) grid[py][px] = 'wall';
      torches.push(
        { x: 9, y: 8 }, { x: 16, y: 8 }, { x: 9, y: 11 }, { x: 16, y: 11 },
        { x: 4, y: 4 }, { x: 21, y: 4 }, { x: 4, y: 15 }, { x: 21, y: 15 },
      );

      stairsPoint = { x: 12, y: 3 };
      props.push({ kind: 'stairs', x: stairsPoint.x, y: stairsPoint.y, blocking: false });
      entryPoint = { x: 12, y: 10 };

      const spCoords = floor === 0
        ? [[4, 6], [8, 3], [17, 3], [22, 6], [4, 12], [8, 16], [17, 16], [22, 12]]
        : [[3, 4], [8, 3], [17, 3], [22, 5], [3, 11], [8, 16], [17, 16], [22, 14], [13, 6], [13, 15]];
      spCoords.forEach(([sx, sy], i) => {
        spawnPoints.push({
          id: `catacomb_${floor}_${i}`,
          type: floor === 1 && i === spCoords.length - 2 ? 'dragon' : i % 4 === 3 ? 'spider' : 'skeleton',
          x: sx,
          y: sy,
          isSubBoss: floor === 1 && i === spCoords.length - 1,
        });
      });
    }

    return {
      zoneId,
      floor,
      width: W,
      height: H,
      grid,
      props,
      torches,
      npcs,
      spawnPoints,
      entryPoint,
      stairsPoint,
    };
  },

  isWalkable(x: number, y: number): boolean {
    const map = this.active;
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const t = map.grid[y][x];
    if (t === 'wall' || t === 'pit' || t === 'ice_wall' || t === 'earth_wall') return false;
    for (const pr of map.props) {
      if (pr.blocking && pr.x === x && pr.y === y) return false;
    }
    for (const npc of map.npcs) {
      if (npc.x === x && npc.y === y) return false;
    }
    return true;
  },

  getZoneLabel(zoneId: ZoneId, floor: 0 | 1 = 0): string {
    const z = CONFIG.zones[zoneId];
    if (!z) return 'Terras de Quimera';
    if (zoneId === 'town') return z.name;
    return `${z.name} · ${floor === 0 ? 'Térreo' : 'Subsolo'}`;
  },

  findPath(
    sx: number,
    sy: number,
    tx: number,
    ty: number,
    blockedSet: Set<number> | null = null,
  ): Array<{ x: number; y: number }> | null {
    if (sx === tx && sy === ty) return [];
    const queue: Array<[number, number]> = [[sx, sy]];
    const visited = new Uint8Array(W * H);
    const parent = new Int16Array(W * H).fill(-1);
    visited[sy * W + sx] = 1;

    const dirs = [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
    ];
    let found = false;

    while (queue.length > 0) {
      const [cx, cy] = queue.shift()!;
      if (cx === tx && cy === ty) {
        found = true;
        break;
      }
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (!this.isWalkable(nx, ny)) continue;
        const idx = ny * W + nx;
        if (visited[idx]) continue;
        if (blockedSet && !(nx === tx && ny === ty) && blockedSet.has(idx)) continue;
        visited[idx] = 1;
        parent[idx] = cy * W + cx;
        queue.push([nx, ny]);
      }
    }

    if (!found) return null;
    const path: Array<{ x: number; y: number }> = [];
    let cur = ty * W + tx;
    const startIdx = sy * W + sx;
    while (cur !== startIdx && cur !== -1) {
      path.push({ x: cur % W, y: Math.floor(cur / W) });
      cur = parent[cur];
    }
    path.reverse();
    return path;
  },
};
