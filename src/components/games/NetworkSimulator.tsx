import { useState } from 'react';
import { motion } from 'framer-motion';
import { Router, Network, Monitor, Server, CheckCircle } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { GhostHelpButton } from '@/components/ghost/GhostHelpButton';
import type { NetworkDevice } from '@/types';

const initialDevices: NetworkDevice[] = [
  { id: 'r1', type: 'router', label: 'Router', ip: '192.168.1.1', x: 50, y: 20, connectedTo: [] },
  { id: 's1', type: 'switch', label: 'Switch', x: 50, y: 45, connectedTo: ['r1'] },
  { id: 'pc1', type: 'pc', label: 'PC-A', ip: '192.168.1.10', x: 20, y: 75, connectedTo: [] },
  { id: 'pc2', type: 'pc', label: 'PC-B', ip: '192.168.1.11', x: 50, y: 75, connectedTo: [] },
  { id: 'srv', type: 'server', label: 'Server', ip: '192.168.1.100', x: 80, y: 75, connectedTo: [] },
];

const missions = [
  {
    id: 'm1',
    title: 'Connect PC-A to the network',
    check: (d: NetworkDevice[]) => d.find((x) => x.id === 'pc1')?.connectedTo.includes('s1'),
    hint: 'Click PC-A, then click the Switch to draw a connection.',
  },
  {
    id: 'm2',
    title: 'Assign correct gateway',
    check: () => true,
    hint: 'The router at 192.168.1.1 is the default gateway for this LAN.',
  },
  {
    id: 'm3',
    title: 'Route packet: PC-A → Server',
    check: (d: NetworkDevice[]) =>
      d.find((x) => x.id === 'pc1')?.connectedTo.includes('s1') &&
      d.find((x) => x.id === 'srv')?.connectedTo.includes('s1'),
    hint: 'Both endpoints must connect through the switch to the router.',
  },
];

const icons = { router: Router, switch: Network, pc: Monitor, server: Server };

interface NetworkSimulatorProps {
  onComplete?: () => void;
}

export function NetworkSimulator({ onComplete }: NetworkSimulatorProps) {
  const [devices, setDevices] = useState(initialDevices);
  const [selected, setSelected] = useState<string | null>(null);
  const [missionIndex, setMissionIndex] = useState(0);
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);

  const mission = missions[missionIndex];

  const handleDeviceClick = (id: string) => {
    if (!selected) {
      setSelected(id);
      return;
    }
    if (selected === id) {
      setSelected(null);
      return;
    }
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === selected && !d.connectedTo.includes(id)) {
          return { ...d, connectedTo: [...d.connectedTo, id] };
        }
        if (d.id === id && !d.connectedTo.includes(selected)) {
          return { ...d, connectedTo: [...d.connectedTo, selected] };
        }
        return d;
      })
    );
    setSelected(null);
  };

  const verifyMission = () => {
    if (mission.check(devices)) {
      setCompletedMissions((c) => [...c, mission.id]);
      if (missionIndex < missions.length - 1) {
        setMissionIndex((i) => i + 1);
      } else {
        onComplete?.();
      }
    }
  };

  return (
    <div className="space-y-6">
      <GhostHelpButton variant="banner" />
      <GlassPanel>
        <div className="flex justify-between items-start mb-2">
          <div>
            <Badge variant="green">Mission {missionIndex + 1}/{missions.length}</Badge>
            <h3 className="font-display text-lg mt-2">{mission.title}</h3>
          </div>
          {completedMissions.length > 0 && (
            <CheckCircle className="text-cyber-green w-6 h-6" />
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-gray-500">💡 {mission.hint}</p>
          <GhostHelpButton />
        </div>
      </GlassPanel>

      <GlassPanel className="relative min-h-[320px] cyber-grid-bg">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {devices.map((d) =>
            d.connectedTo.map((targetId) => {
              const target = devices.find((t) => t.id === targetId);
              if (!target || d.id > targetId) return null;
              return (
                <line
                  key={`${d.id}-${targetId}`}
                  x1={`${d.x}%`}
                  y1={`${d.y}%`}
                  x2={`${target.x}%`}
                  y2={`${target.y}%`}
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeDasharray="4"
                  opacity="0.6"
                />
              );
            })
          )}
        </svg>
        {devices.map((d) => {
          const Icon = icons[d.type];
          const isSelected = selected === d.id;
          return (
            <motion.button
              key={d.id}
              type="button"
              onClick={() => handleDeviceClick(d.id)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center p-3 rounded-xl border transition-all ${
                isSelected
                  ? 'border-cyber-cyan shadow-neon bg-cyber-cyan/10'
                  : 'border-cyber-border bg-cyber-surface/80 hover:border-cyber-cyan/50'
              }`}
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
              whileHover={{ scale: 1.05 }}
            >
              <Icon className="w-8 h-8 text-cyber-cyan mb-1" />
              <span className="text-xs font-medium">{d.label}</span>
              {d.ip && <span className="text-[10px] font-mono text-gray-500">{d.ip}</span>}
            </motion.button>
          );
        })}
      </GlassPanel>

      <div className="flex gap-3">
        <Button onClick={verifyMission} glow>
          Verify Mission
        </Button>
        <Button variant="ghost" onClick={() => setDevices(initialDevices)}>
          Reset Topology
        </Button>
      </div>

      <GlassPanel>
        <h4 className="text-cyber-cyan text-sm font-semibold mb-2">Subnetting Quick Tip</h4>
        <p className="text-sm text-gray-400">
          A /24 network like 192.168.1.0 uses addresses .1–.254. The router (.1) routes packets
          between your LAN and the internet. Practice connecting all devices through the switch
          before they can talk to each other.
        </p>
      </GlassPanel>
    </div>
  );
}
