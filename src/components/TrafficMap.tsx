import { useState, useEffect, useRef } from 'react';
import { Settings2, Zap, AlertCircle, Ambulance } from 'lucide-react';

// Generate a grid of intersections
const GRID_SIZE = 5;
const initialIntersections = Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => ({
  id: i,
  x: i % GRID_SIZE,
  y: Math.floor(i / GRID_SIZE),
  congestion: Math.random(), // 0 to 1
  signalState: Math.random() > 0.5 ? 'green' : 'red',
  name: `Intersection ${String.fromCharCode(65 + Math.floor(i / GRID_SIZE))}${i % GRID_SIZE + 1}`
}));

export default function TrafficMap() {
  const [intersections, setIntersections] = useState(initialIntersections);
  const [selectedIntersection, setSelectedIntersection] = useState<number | null>(null);
  
  const ambulanceRef = useRef<{active: boolean, x: number, y: number, targetX: number, targetY: number} | null>(null);
  const [ambulanceState, setAmbulanceState] = useState(ambulanceRef.current);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Handle Ambulance Movement
      let nextAmb = ambulanceRef.current;
      if (!nextAmb) {
        if (Math.random() > 0.85) {
          nextAmb = { 
            active: true, 
            x: 0, 
            y: Math.floor(Math.random() * GRID_SIZE), 
            targetX: GRID_SIZE - 1, 
            targetY: Math.floor(Math.random() * GRID_SIZE) 
          };
        }
      } else {
        let { x, y, targetX, targetY } = nextAmb;
        if (x < targetX) x += 1;
        else if (x > targetX) x -= 1;
        else if (y < targetY) y += 1;
        else if (y > targetY) y -= 1;
        else nextAmb = null;

        if (nextAmb) nextAmb = { active: true, x, y, targetX, targetY };
      }
      ambulanceRef.current = nextAmb;
      setAmbulanceState(nextAmb);

      setIntersections(prev => prev.map(int => {
        // Randomly change signal state occasionally
        let newSignalState = Math.random() > 0.8 ? (int.signalState === 'green' ? 'red' : 'green') : int.signalState;
        let newCongestion = int.congestion;

        if (nextAmb) {
          const isImmediatePath =
            (int.x === nextAmb.x && int.y === nextAmb.y) ||
            (nextAmb.x < nextAmb.targetX && int.x === nextAmb.x + 1 && int.y === nextAmb.y) ||
            (nextAmb.x > nextAmb.targetX && int.x === nextAmb.x - 1 && int.y === nextAmb.y) ||
            (nextAmb.x === nextAmb.targetX && nextAmb.y < nextAmb.targetY && int.x === nextAmb.x && int.y === nextAmb.y + 1) ||
            (nextAmb.x === nextAmb.targetX && nextAmb.y > nextAmb.targetY && int.x === nextAmb.x && int.y === nextAmb.y - 1);

          if (isImmediatePath) {
             newSignalState = 'green';
             newCongestion = Math.max(0, newCongestion - 0.4);
          }
        } else {
          // Adjust congestion based on signal state (green reduces, red increases)
          if (newSignalState === 'green') {
            newCongestion = Math.max(0, newCongestion - 0.05);
          } else {
            newCongestion = Math.min(1, newCongestion + 0.05);
          }
          // Add some random noise
          newCongestion = Math.max(0, Math.min(1, newCongestion + (Math.random() * 0.1 - 0.05)));
        }

        return { ...int, signalState: newSignalState, congestion: newCongestion };
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getCongestionColor = (level: number) => {
    if (level < 0.3) return 'bg-emerald-500';
    if (level < 0.7) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const selectedData = selectedIntersection !== null ? intersections[selectedIntersection] : null;

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live Traffic Network</h1>
          <p className="text-sm text-slate-500">Real-time sensor data and ML-driven signal states</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Low
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div> Medium
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-red-500"></div> High
          </div>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Map Area */}
        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-8 relative overflow-hidden flex items-center justify-center shadow-inner">
          {/* Grid Lines (Roads) */}
          <div className="absolute inset-0 opacity-20" 
               style={{ 
                 backgroundImage: 'linear-gradient(#475569 2px, transparent 2px), linear-gradient(90deg, #475569 2px, transparent 2px)',
                 backgroundSize: '20% 20%',
                 backgroundPosition: 'center center'
               }}>
          </div>

          {/* Intersections */}
          <div className="relative w-full max-w-2xl aspect-square grid grid-cols-5 grid-rows-5 gap-0">
            {intersections.map((int) => (
              <div key={int.id} className="relative flex items-center justify-center">
                {/* Connecting roads visualization based on congestion */}
                {int.x < GRID_SIZE - 1 && (
                  <div className={`absolute right-0 top-1/2 -translate-y-1/2 h-2 w-1/2 ${getCongestionColor((int.congestion + intersections[int.id + 1].congestion) / 2)} opacity-60`}></div>
                )}
                {int.y < GRID_SIZE - 1 && (
                  <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-1/2 ${getCongestionColor((int.congestion + intersections[int.id + GRID_SIZE].congestion) / 2)} opacity-60`}></div>
                )}
                {int.x > 0 && (
                  <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-2 w-1/2 ${getCongestionColor((int.congestion + intersections[int.id - 1].congestion) / 2)} opacity-60`}></div>
                )}
                {int.y > 0 && (
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-2 h-1/2 ${getCongestionColor((int.congestion + intersections[int.id - GRID_SIZE].congestion) / 2)} opacity-60`}></div>
                )}

                {/* Intersection Node */}
                <button 
                  onClick={() => setSelectedIntersection(int.id)}
                  className={`relative z-10 w-6 h-6 rounded-full border-2 transition-transform hover:scale-150 ${
                    selectedIntersection === int.id ? 'border-white scale-150 shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'border-slate-800'
                  } ${getCongestionColor(int.congestion)}`}
                >
                  {/* Signal Indicator */}
                  <div className={`absolute -top-3 -right-3 w-3 h-3 rounded-full border border-slate-900 ${
                    int.signalState === 'green' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                  }`}></div>
                </button>
              </div>
            ))}

            {/* Ambulance Overlay */}
            {ambulanceState && (
              <div
                className="absolute z-20 transition-all duration-1000 ease-linear flex items-center justify-center"
                style={{
                  left: `${(ambulanceState.x + 0.5) * 20}%`,
                  top: `${(ambulanceState.y + 0.5) * 20}%`,
                  width: '32px',
                  height: '32px',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-50"></div>
                <div className="relative bg-white p-1.5 rounded-full shadow-lg border-2 border-red-500 text-red-500 z-10">
                  <Ambulance className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Details Panel */}
        <div className="w-80 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <Settings2 className="w-4 h-4" />
              Intersection Details
            </h2>
          </div>
          
          {selectedData ? (
            <div className="p-6 flex-1 overflow-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-1">{selectedData.name}</h3>
              <p className="text-sm text-slate-500 mb-6">ID: INT-{selectedData.id.toString().padStart(4, '0')}</p>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">Current Congestion</span>
                    <span className="font-medium text-slate-900">{Math.round(selectedData.congestion * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${getCongestionColor(selectedData.congestion)}`}
                      style={{ width: `${selectedData.congestion * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Signal State</div>
                    <div className="flex items-center gap-2 font-semibold capitalize">
                      <div className={`w-2.5 h-2.5 rounded-full ${selectedData.signalState === 'green' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                      {selectedData.signalState}
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Wait Time</div>
                    <div className="font-semibold text-slate-900">
                      {Math.round(selectedData.congestion * 120)}s
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    ML Model Action
                  </h4>
                  {ambulanceState && (
                    (selectedData.x === ambulanceState.x && selectedData.y === ambulanceState.y) ||
                    (ambulanceState.x < ambulanceState.targetX && selectedData.x === ambulanceState.x + 1 && selectedData.y === ambulanceState.y) ||
                    (ambulanceState.x > ambulanceState.targetX && selectedData.x === ambulanceState.x - 1 && selectedData.y === ambulanceState.y) ||
                    (ambulanceState.x === ambulanceState.targetX && ambulanceState.y < ambulanceState.targetY && selectedData.x === ambulanceState.x && selectedData.y === ambulanceState.y + 1) ||
                    (ambulanceState.x === ambulanceState.targetX && ambulanceState.y > ambulanceState.targetY && selectedData.x === ambulanceState.x && selectedData.y === ambulanceState.y - 1)
                  ) ? (
                    <div className="bg-red-50 text-red-800 p-3 rounded-lg text-sm border border-red-200 flex items-start gap-2">
                      <Ambulance className="w-4 h-4 mt-0.5 shrink-0" />
                      <p><strong>Emergency Preemption Active.</strong> Forcing green light to clear path for approaching ambulance.</p>
                    </div>
                  ) : (
                    <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-sm border border-blue-100">
                      {selectedData.congestion > 0.7 ? (
                        <p>High congestion detected. Extending green light phase by 15s for main arterial.</p>
                      ) : selectedData.congestion < 0.3 ? (
                        <p>Low volume. Switching to energy-saving adaptive cycle.</p>
                      ) : (
                        <p>Traffic flowing optimally. Maintaining standard predictive cycle.</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 flex-1 flex flex-col items-center justify-center text-center text-slate-400">
              <AlertCircle className="w-12 h-12 mb-3 opacity-20" />
              <p>Select an intersection on the map to view detailed metrics and ML actions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
