export interface Shelf {
  key: string;
  name: string;
  note: string;
}

export const shelves: Shelf[] = [
  {
    key: 'waist',
    name: 'Contracts, Primitives & Fabrics',
    note: 'Frozen L1 waist xrabi (ChanABI, BusABI, TechABI, SocketABI), L2 primitives (xrmath, xrchan, xrtrust, xrphy), L3a buses (amba, tilelink, wishbone, obi, avalon, ucie), and L3b fabrics (xbar, bridge, busprobe, noc).',
  },
  {
    key: 'ip',
    name: 'Twelve L4 IP Domains',
    note: 'Bus- and PDK-neutral domain workspaces: ipaccel, ipcoh, ipmem, ipirq, ipdebug, ipsec, ipsys, ipserial, iptimer, ipstorage, ipnet, and ipmedia.',
  },
  {
    key: 'core',
    name: 'Cores & Accelerators',
    note: '24 independent CoreSocket (Tier-M/A/S) and AccelSocket repos: rvcore, hazard3, kianv, ibex, cv32e40p, cva6, xiangshan, aacore, lacore, mpcore, xxcore, la500, picorv32, serv, veer, ao486, croc, tinyqv, vortex, verigpu, tiny-gpu, ne16, whisper, and yolo26n.',
  },
  {
    key: 'target',
    name: 'Targets, Examples & Verification',
    note: 'Five decoupled X-Target providers (pdkics55 109, pdksky130 109, pdkihp130 109, fpgatarget 110, simbehav 126), xirang 0.5.0, L6 examples (soc/* and to2610/*), and X-Verify (eda-mlvp-ci 8/8, rvcore SBI+Sv32, cva6 RustSBI, unbounded k-induction, yosys mutate, difftest, and OS/RTOS matrices).',
  },
];

export const manifest: string[] = [
  'name: gpio',
  'spec: "2.0"',
  'layer: L4',
  'deps: { xrabi: ^0.1, xrmath: ^0.1 }',
  'dev_deps: { amba: ^0.1 }',
  'params:',
  '  numPins: { values: [8, 16, 32], default: 32 }',
  'contract:',
  '  ctrl:    { shape: flat, aw: 8, dw: 32 }',
];
