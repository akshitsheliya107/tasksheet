// import { useState, useEffect } from "react";
// import { Briefcase, Pickaxe, Zap, Sun, SlidersHorizontal, Clock } from "lucide-react";

// export default function KekaTimer() {
//   const [baseHours, setBaseHours] = useState(8);
//   const [isCustom, setIsCustom] = useState(false);
//   const [customHours, setCustomHours] = useState(7);
//   const [inputLines, setInputLines] = useState("");
//   const [nowTick, setNowTick] = useState(Date.now());

//   useEffect(() => {
//     // Update the "now" time every second to keep the timer live
//     const interval = setInterval(() => {
//       setNowTick(Date.now());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const handleModeClick = (hours) => {
//     setIsCustom(false);
//     setBaseHours(hours);
//   };

//   const handleCustomClick = () => {
//     setIsCustom(true);
//     setBaseHours(customHours);
//   };

//   const parseTimeToday = (timeStr) => {
//     if (!timeStr || timeStr.toUpperCase().includes("MISSING")) return null;
//     const cleaned = timeStr.trim().replace(/\s+/g, " ").toUpperCase();
//     const today = new Date();
//     const parts = cleaned.split(" ");
//     if (parts.length < 2) return null;
    
//     const time = parts[0];
//     const meridian = parts[1];
    
//     const timeParts = time.split(":").map(Number);
//     if (timeParts.length < 2) return null;
    
//     const h = timeParts[0];
//     const m = timeParts[1];
//     const s = timeParts[2] || 0;
    
//     let hours = h % 12;
//     if (meridian === "PM") hours += 12;
    
//     return new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, m, s);
//   };

//   const formatTime = (date) => {
//     if (!date) return "-";
//     return date.toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//       second: "2-digit",
//       hour12: true,
//     });
//   };

//   const msToHMS = (ms) => {
//     if (ms < 0) ms = 0;
//     const totalMin = Math.floor(ms / 60000);
//     const h = Math.floor(totalMin / 60);
//     const m = totalMin % 60;
//     return `${h}h ${m.toString().padStart(2, "0")}m`;
//   };

//   const calculateResult = () => {
//     const lines = inputLines.trim().split(/\r?\n/).filter(Boolean);
//     if (lines.length === 0) {
//       return { error: "utaval che ?" };
//     }

//     const punchIn = parseTimeToday(lines[0]);
//     if (!punchIn) {
//       return { error: "Invalid time format" };
//     }

//     const targetWorkMs = baseHours * 60 * 60 * 1000;
//     let totalBreakMs = 0;

//     for (let i = 1; i < lines.length; i += 2) {
//       const out = parseTimeToday(lines[i]);
//       const inn = parseTimeToday(lines[i + 1]);
//       if (out && inn) {
//         totalBreakMs += inn - out;
//       } else if (out && !inn) {
//         totalBreakMs += nowTick - out;
//       }
//     }

//     const theoreticalPunchOut = new Date(punchIn.getTime() + targetWorkMs + totalBreakMs);
//     let workedMs = nowTick - punchIn.getTime() - totalBreakMs;
//     if (workedMs < 0) workedMs = 0;

//     const workedHours = workedMs / (1000 * 60 * 60);

//     let statusClass = "";
//     let statusText = "";

//     if (workedHours >= baseHours) {
//       statusClass = "text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse";
//       statusText = "JALDI BHAGO! TIME PATI GYO!";
//     } else if (workedHours >= 9) {
//       statusClass = "text-amber-500";
//       statusText = "9 pura!";
//     } else if (workedHours >= 8.5) {
//       statusClass = "text-amber-500";
//       statusText = "8.5 pura!";
//     } else {
//       statusClass = "text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]";
//       statusText = "hju var che kam kro ";
//     }

//     return {
//       workedMs,
//       workedHours,
//       statusClass,
//       statusText,
//       targetWorkMs,
//       totalBreakMs,
//       punchIn,
//       theoreticalPunchOut,
//     };
//   };

//   const res = calculateResult();

//   return (
//     <div className="w-full max-w-2xl mx-auto p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700 text-gray-100 font-sans animate-fadeIn">
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent tracking-tight">
//           KEKA TIME METER
//         </h1>
//         <p className="text-gray-400 text-lg">Know exactly when you can escape! 🚀</p>
//       </div>

//       <div className="flex flex-wrap justify-center gap-3 mb-6">
//         <button
//           onClick={() => handleModeClick(8)}
//           className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-semibold border ${
//             !isCustom && baseHours === 8
//               ? "bg-cyan-500 border-cyan-400 text-gray-900 shadow-[0_0_20px_rgba(6,182,212,0.4)] transform -translate-y-1"
//               : "bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
//           }`}
//         >
//           <Briefcase size={18} /> Product (8h)
//         </button>
//         <button
//           onClick={() => handleModeClick(8.5)}
//           className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-semibold border ${
//             !isCustom && baseHours === 8.5
//               ? "bg-cyan-500 border-cyan-400 text-gray-900 shadow-[0_0_20px_rgba(6,182,212,0.4)] transform -translate-y-1"
//               : "bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
//           }`}
//         >
//           <Pickaxe size={18} /> CF (8.5h)
//         </button>
//         <button
//           onClick={() => handleModeClick(9)}
//           className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-semibold border ${
//             !isCustom && baseHours === 9
//               ? "bg-cyan-500 border-cyan-400 text-gray-900 shadow-[0_0_20px_rgba(6,182,212,0.4)] transform -translate-y-1"
//               : "bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
//           }`}
//         >
//           <Zap size={18} /> 9 Hours
//         </button>
//         <button
//           onClick={() => handleModeClick(5)}
//           className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-semibold border ${
//             !isCustom && baseHours === 5
//               ? "bg-cyan-500 border-cyan-400 text-gray-900 shadow-[0_0_20px_rgba(6,182,212,0.4)] transform -translate-y-1"
//               : "bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
//           }`}
//         >
//           <Sun size={18} /> Half Day
//         </button>
//       </div>

//       <div className="flex flex-wrap justify-center gap-3 mb-8">
//         {isCustom && (
//           <input
//             type="number"
//             step="0.25"
//             min="1"
//             value={customHours}
//             onChange={(e) => {
//               setCustomHours(Number(e.target.value));
//               setBaseHours(Number(e.target.value));
//             }}
//             className="px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-center text-white w-32 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
//           />
//         )}
//         <button
//           onClick={handleCustomClick}
//           className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 font-semibold border ${
//             isCustom
//               ? "bg-cyan-500 border-cyan-400 text-gray-900 shadow-[0_0_20px_rgba(6,182,212,0.4)] transform -translate-y-1"
//               : "bg-gray-800 border-gray-600 text-gray-200 hover:bg-gray-700"
//           }`}
//         >
//           <SlidersHorizontal size={18} /> Custom for early leave
//         </button>
//       </div>

//       <div className="bg-gray-800/80 rounded-2xl p-6 border border-gray-700 shadow-inner mb-8">
//         <label className="flex items-center gap-2 text-gray-300 font-medium mb-3">
//           <Clock size={16} /> Paste KEKA Time stamps Here:
//         </label>
//         <textarea
//           value={inputLines}
//           onChange={(e) => setInputLines(e.target.value)}
//           placeholder={`Example:\n9:20:36 AM\n1:01:21 PM\n1:44:46 PM\nMISSING`}
//           className="w-full min-h-[140px] p-4 bg-gray-900/50 border border-gray-600 rounded-xl text-gray-100 font-mono text-base resize-y focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
//         />
//       </div>

//       <div className="text-center">
//         {res.error ? (
//           <div className="text-red-400 text-xl font-medium mt-4">{res.error}</div>
//         ) : (
//           <div className="animate-slideDown">
//             <div className="text-3xl text-yellow-400 font-bold tracking-wide mb-4">
//               Worked Till Now : {msToHMS(res.workedMs)}
//             </div>
            
//             <div className={`text-4xl md:text-5xl font-extrabold mb-6 ${res.statusClass}`}>
//               {res.statusText}
//             </div>

//             {res.workedHours >= baseHours ? (
//               <div className="text-2xl text-yellow-400 font-bold mb-4">
//                 Punch mari ne jajo
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
//                 <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-sm">
//                   <div className="text-gray-400 text-sm mb-1 font-medium">Target</div>
//                   <div className="text-white text-lg font-bold">
//                     {isCustom ? `${baseHours}h (Custom)` : `${baseHours}h`}
//                   </div>
//                 </div>
//                 <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-sm">
//                   <div className="text-gray-400 text-sm mb-1 font-medium">Punch In</div>
//                   <div className="text-white text-lg font-bold">{formatTime(res.punchIn)}</div>
//                 </div>
//                 <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-sm">
//                   <div className="text-gray-400 text-sm mb-1 font-medium leading-tight">Ghare javano time</div>
//                   <div className="text-emerald-400 text-lg font-bold">{formatTime(res.theoreticalPunchOut)}</div>
//                 </div>
//                 <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-sm">
//                   <div className="text-gray-400 text-sm mb-1 font-medium">Total Break</div>
//                   <div className="text-white text-lg font-bold">{msToHMS(res.totalBreakMs)}</div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
      
//     <h1 className="text-lg text-center my-6 font-extrabold mb-2 bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent tracking-tight">
//        - વીર માંગડો (લવલી પાનવાળી ગલી)
//       </h1>
//     </div>
//   );
// }

import { useState, useEffect, useRef, createElement } from "react";
import { 
  Briefcase, Pickaxe, Zap, Sun, SlidersHorizontal, Clock, Minus, Plus,
  Timer, TrendingUp, Coffee, LogOut, Target, AlertCircle,
  CheckCircle2, Sparkles, RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";

export default function KekaTimer() {
  const [baseHours, setBaseHours] = useState(9);
  const [isCustom, setIsCustom] = useState(false);
  const [customHours, setCustomHours] = useState(7);
  const [inputLines, setInputLines] = useState("");
  const timestampsRef = useRef(null);
  const [nowTick, setNowTick] = useState(Date.now());
  const [fetchingKekaTimes, setFetchingKekaTimes] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const textarea = timestampsRef.current;
    if (!textarea) return;

    const minHeight = 96;
    const maxHeight = 320;
    textarea.style.height = "auto";
    const contentHeight = textarea.scrollHeight;
    textarea.style.height = `${Math.min(Math.max(contentHeight, minHeight), maxHeight)}px`;
    textarea.style.overflowY = contentHeight > maxHeight ? "auto" : "hidden";
  }, [inputLines]);

  const handleModeClick = (hours) => {
    setIsCustom(false);
    setBaseHours(hours);
  };

  const handleCustomClick = () => {
    setIsCustom(true);
    setBaseHours(customHours);
  };

  const adjustCustomHours = (amount) => {
    const nextHours = Math.max(1, Math.round((customHours + amount) * 4) / 4);
    setCustomHours(nextHours);
    setBaseHours(nextHours);
  };

  const handleFetchKekaTimes = async () => {
    if (fetchingKekaTimes) return;

    setFetchingKekaTimes(true);
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    const requestId = `keka-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    try {
      const result = await new Promise((resolve, reject) => {
        const handleMessage = (event) => {
          if (
            event.source !== window ||
            event.origin !== window.location.origin ||
            event.data?.source !== "time-tracker-keka-extension" ||
            event.data?.type !== "KEKA_TIMES_RESULT" ||
            event.data?.requestId !== requestId
          ) {
            return;
          }

          window.removeEventListener("message", handleMessage);
          clearTimeout(timeoutId);
          resolve(event.data);
        };

        const timeoutId = setTimeout(() => {
          window.removeEventListener("message", handleMessage);
          reject(new Error("Keka extension was not detected or did not respond. You can paste punch times manually; existing times are unchanged."));
        }, 30000);

        window.addEventListener("message", handleMessage);
        window.postMessage({
          source: "time-tracker-keka-app",
          type: "FETCH_KEKA_TIMES",
          requestId,
          date: today,
        }, window.location.origin);
      });

      if (!result.success) {
        throw new Error(result.error || "Could not read today's Keka timestamps.");
      }

      if (!Array.isArray(result.times) || result.times.length === 0) {
        throw new Error("No punch times found in today's Keka attendance details.");
      }

      setInputLines(result.times.join("\n"));
      toast.success(`Fetched ${result.times.length} Keka punch time${result.times.length === 1 ? "" : "s"}`);
    } catch (error) {
      console.error("[KEKA] Failed to fetch attendance times:", error);
      toast.error(error.message || "Could not fetch Keka timestamps");
    } finally {
      setFetchingKekaTimes(false);
    }
  };

  const parseTimeToday = (timeStr) => {
    if (!timeStr || timeStr.toUpperCase().includes("MISSING")) return null;
    const cleaned = timeStr.trim().replace(/\s+/g, " ").toUpperCase();
    const today = new Date();
    const parts = cleaned.split(" ");
    if (parts.length < 2) return null;
    
    const time = parts[0];
    const meridian = parts[1];
    
    const timeParts = time.split(":").map(Number);
    if (timeParts.length < 2) return null;
    
    const h = timeParts[0];
    const m = timeParts[1];
    const s = timeParts[2] || 0;
    
    let hours = h % 12;
    if (meridian === "PM") hours += 12;
    
    return new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, m, s);
  };

  const formatTime = (date) => {
    if (!date) return "-";
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const msToHMS = (ms) => {
    if (ms < 0) ms = 0;
    const totalMin = Math.floor(ms / 60000);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return `${h}h ${m.toString().padStart(2, "0")}m`;
  };

  const calculateResult = () => {
    const lines = inputLines.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length === 0) {
      return { error: "Paste your KEKA timestamps to start tracking ⏰" };
    }

    const punchIn = parseTimeToday(lines[0]);
    if (!punchIn) {
      return { error: "Invalid time format. Check your input!" };
    }

    const targetWorkMs = baseHours * 60 * 60 * 1000;
    let totalBreakMs = 0;

    for (let i = 1; i < lines.length; i += 2) {
      const out = parseTimeToday(lines[i]);
      const inn = parseTimeToday(lines[i + 1]);
      if (out && inn) {
        totalBreakMs += inn - out;
      } else if (out && !inn) {
        totalBreakMs += nowTick - out;
      }
    }

    const theoreticalPunchOut = new Date(punchIn.getTime() + targetWorkMs + totalBreakMs);
    let workedMs = nowTick - punchIn.getTime() - totalBreakMs;
    if (workedMs < 0) workedMs = 0;

    const workedHours = workedMs / (1000 * 60 * 60);
    const progressPercent = Math.min((workedHours / baseHours) * 100, 100);

    let statusClass = "";
    let statusText = "";
    let statusIcon = null;

    if (workedHours >= baseHours) {
      statusClass = "text-red-600 dark:text-red-400";
      statusText = "JALDI BHAGO! TIME PATI GYO!";
      statusIcon = <AlertCircle className="animate-pulse" size={32} />;
    } else if (workedHours >= 9) {
      statusClass = "text-amber-600 dark:text-amber-400";
      statusText = "9 Hours Complete! 🎯";
      statusIcon = <CheckCircle2 size={32} />;
    } else if (workedHours >= 8.5) {
      statusClass = "text-amber-600 dark:text-amber-400";
      statusText = "8.5 Hours Done! ⚡";
      statusIcon = <CheckCircle2 size={32} />;
    } else {
      statusClass = "text-emerald-600 dark:text-emerald-400";
      statusText = "Hju var che, kam kro 💪";
      statusIcon = <Sparkles size={32} />;
    }

    return {
      workedMs,
      workedHours,
      statusClass,
      statusText,
      statusIcon,
      progressPercent,
      targetWorkMs,
      totalBreakMs,
      punchIn,
      theoreticalPunchOut,
    };
  };

  const res = calculateResult();
  const timeMotionState = res.error
    ? "live"
    : res.workedHours >= baseHours
    ? "complete"
    : res.progressPercent >= 95
    ? "warning"
    : "live";
  const workedTimeLabel = res.error ? "" : msToHMS(res.workedMs);
  const workedTimeColor =
    timeMotionState === "complete"
      ? "text-red-600 dark:text-red-400"
      : timeMotionState === "warning"
      ? "text-amber-600 dark:text-amber-400"
      : "text-emerald-700 dark:text-emerald-400";

  const modeButtons = [
    { hours: 8, icon: Briefcase, label: "Product", sub: "8h" },
    { hours: 8.5, icon: Pickaxe, label: "CF", sub: "8.5h" },
    { hours: 9, icon: Zap, label: "Full Day", sub: "9h" },
    { hours: 5, icon: Sun, label: "Half Day", sub: "5h" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto animate-fadeIn text-gray-900 dark:text-gray-100">

      {/* MODE SELECTOR */}
      <section className="bg-white dark:bg-[#242424] rounded-xl border border-gray-200 dark:border-[#333333] shadow-sm p-4 mb-3">
        <h3 className="text-gray-800 dark:text-gray-200 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
          <Target size={16} className="text-emerald-600 dark:text-emerald-400" />
          Select Work Mode
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
          {modeButtons.map((btn) => {
            const Icon = btn.icon;
            const isActive = !isCustom && baseHours === btn.hours;
            return (
              <button
                key={btn.hours}
                onClick={() => handleModeClick(btn.hours)}
                className={`relative group flex min-h-20 flex-col items-center justify-center gap-1.5 p-2 rounded-lg transition-all duration-200 border ${
                  isActive
                    ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                    : "bg-gray-50 dark:bg-[#2A2A2A] border-gray-200 dark:border-[#404040] hover:border-emerald-500 dark:hover:border-emerald-500"
                }`}
              >
                <Icon size={21} className={isActive ? "text-white" : "text-emerald-600 dark:text-emerald-400"} />
                <div className="text-center">
                  <div className={`font-semibold text-sm ${isActive ? "text-white" : "text-gray-800 dark:text-gray-200"}`}>
                    {btn.label}
                  </div>
                  <div className={`text-xs ${isActive ? "text-emerald-100" : "text-gray-500 dark:text-gray-400"}`}>
                    {btn.sub}
                  </div>
                </div>
                {isActive && (
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Custom Hours */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-200 dark:border-[#333333]">
          <button
            onClick={handleCustomClick}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 font-semibold border-2 ${
              isCustom
                ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                : "bg-gray-50 dark:bg-[#2A2A2A] border-gray-200 dark:border-[#404040] text-gray-700 dark:text-gray-300 hover:border-emerald-500"
            }`}
          >
            <SlidersHorizontal size={16} /> Custom Hours
          </button>
          
          {isCustom && (
            <div className="flex items-center gap-2 bg-white dark:bg-[#2A2A2A] border border-emerald-500/50 rounded-lg p-1 animate-slideDown shadow-sm">
              <button
                type="button"
                onClick={() => adjustCustomHours(-0.25)}
                disabled={customHours <= 1}
                aria-label="Decrease custom hours by 15 minutes"
                className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-40 dark:text-gray-300 dark:hover:bg-[#383838]"
              >
                <Minus size={15} />
              </button>
              <input
                type="number"
                step="0.25"
                min="1"
                value={customHours}
                onChange={(e) => {
                  if (e.target.value === "") return;
                  const hours = Math.max(1, Number(e.target.value));
                  if (!Number.isNaN(hours)) {
                    setCustomHours(hours);
                    setBaseHours(hours);
                  }
                }}
                className="keka-hours-input w-14 appearance-none bg-transparent text-gray-900 dark:text-white text-center text-base font-semibold focus:outline-none"
                aria-label="Custom work hours"
              />
              <span className="text-gray-500 dark:text-gray-400 text-sm">hours</span>
              <button
                type="button"
                onClick={() => adjustCustomHours(0.25)}
                aria-label="Increase custom hours by 15 minutes"
                className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#383838]"
              >
                <Plus size={15} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* INPUT AREA */}
      <section className="bg-white dark:bg-[#242424] rounded-xl border border-gray-200 dark:border-[#333333] shadow-sm p-4 mb-3">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="flex items-center gap-2 text-gray-800 dark:text-gray-200 font-semibold text-sm uppercase tracking-wider">
            <Clock size={16} className="text-emerald-600 dark:text-emerald-400" />
            KEKA Timestamps
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleFetchKekaTimes}
              disabled={fetchingKekaTimes}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-semibold transition-colors"
            >
              <RefreshCw size={14} className={fetchingKekaTimes ? "animate-spin" : ""} />
              {fetchingKekaTimes ? "Fetching..." : "Fetch Keka Times"}
            </button>
            {inputLines && (
              <button
                type="button"
                onClick={() => setInputLines("")}
                className="text-xs text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">
          Automatic fetch is optional and requires the browser extension. Without it, paste your punch times here; a failed fetch will not replace your existing times.
        </p>
        <div className="relative">
          <textarea
            ref={timestampsRef}
            value={inputLines}
            onChange={(e) => setInputLines(e.target.value)}
            placeholder={`9:20:36 AM\n1:01:21 PM\n1:44:46 PM\nMISSING`}
            rows={4}
            className="w-full min-h-24 max-h-80 p-3 bg-gray-50 dark:bg-[#1A1A1A] border border-gray-200 dark:border-[#404040] rounded-lg text-gray-800 dark:text-gray-200 font-sans text-sm leading-6 resize-y overflow-y-hidden focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-[height,border-color,box-shadow] placeholder-gray-400 dark:placeholder-gray-600"
          />
          <div className="absolute top-3 right-3 px-2 py-1 bg-white dark:bg-[#2A2A2A] rounded-md text-xs text-gray-500 dark:text-gray-400 font-mono border border-gray-200 dark:border-[#404040]">
            {inputLines.split('\n').filter(l => l.trim()).length} lines
          </div>
        </div>
      </section>

      {/* RESULTS AREA */}
      {res.error ? (
        <div className="bg-white dark:bg-[#242424] rounded-xl border border-gray-200 dark:border-[#333333] shadow-sm p-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-100 dark:bg-[#2A2A2A] rounded-xl mb-4">
            <Clock size={26} className="text-gray-400 dark:text-gray-500" />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-base font-medium">{res.error}</p>
        </div>
      ) : (
        <section className="bg-white dark:bg-[#242424] rounded-xl border border-gray-200 dark:border-[#333333] shadow-sm p-4 animate-slideDown">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(220px,3fr)] gap-4 lg:gap-5">
            <div className="min-w-0 flex flex-col justify-center">
            {/* Worked Time */}
            <div className="text-center mb-4">
              <div className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center justify-center gap-2">
                <TrendingUp size={14} />
                Worked Till Now
              </div>
              <div
                key={workedTimeLabel}
                aria-live="polite"
                className={`keka-time-value keka-time-value-${timeMotionState} text-4xl md:text-5xl font-bold ${workedTimeColor} tabular-nums`}
              >
                {workedTimeLabel}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-600 dark:text-slate-400 mb-2 font-medium">
                <span>0h</span>
                <span className="font-bold">{res.progressPercent.toFixed(1)}%</span>
                <span>{baseHours}h</span>
              </div>
              <div className="h-2.5 bg-gray-200 dark:bg-[#1A1A1A] rounded-full overflow-hidden border border-gray-300 dark:border-[#404040]">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    res.progressPercent >= 100
                      ? "bg-red-600"
                      : res.progressPercent >= 95
                      ? "bg-amber-500"
                      : "bg-emerald-600"
                  }`}
                  style={{ width: `${res.progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Status Message */}
            <div className={`keka-status-${timeMotionState} flex items-center justify-center gap-3 mb-4 ${res.statusClass}`}>
              {res.statusIcon}
              <div className="text-xl md:text-2xl font-bold text-center">
                {res.statusText}
              </div>
            </div>

            {res.workedHours >= baseHours ? (
              <div className="keka-complete-panel flex items-center justify-center gap-2 text-center bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded-lg p-3">
                <LogOut className="text-red-500 dark:text-red-400" size={20} />
                <div className="text-lg font-bold text-red-600 dark:text-red-300">
                  Punch mari ne jajo! 🏃‍♂️💨
                </div>
              </div>
            ) : null}
            </div>

            <div className="grid grid-cols-1 gap-2 content-center">
              <StatCard
                icon={LogOut}
                label="Ghare javano time"
                value={formatTime(res.theoreticalPunchOut)}
                color="emerald"
                highlight
                prominent
              />
              <StatCard
                icon={Coffee}
                label="Total Break"
                value={msToHMS(res.totalBreakMs)}
                color="amber"
                prominent
              />
              <StatCard
                icon={Target}
                label="Target"
                value={`${baseHours}h${isCustom ? " (Custom)" : ""}`}
                color="cyan"
              />
              <StatCard
                icon={Briefcase}
                label="Punch In"
                value={formatTime(res.punchIn)}
                color="blue"
              />
            </div>
          </div>
        </section>
      )}

      {/* FOOTER
      <div className="mt-6 text-center">
        <div className="inline-block px-6 py-3 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700/50 shadow-sm">
          <p className="text-sm font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 dark:from-cyan-400 dark:to-indigo-500 bg-clip-text text-transparent">
            ✨ વીર માંગડો (લવલી પાનવાળી ગલી) ✨
          </p>
        </div>
      </div> */}
    </div>
  );
}

// ─── Stat Card Component ──────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  color = "cyan",
  highlight = false,
  prominent = false,
}) {
  const lightColors = {
    cyan: "border-emerald-200 text-emerald-700",
    blue: "border-gray-200 text-gray-700",
    emerald: "border-emerald-200 text-emerald-700",
    amber: "border-amber-200 text-amber-700",
  };

  const darkColors = {
    cyan: "dark:border-emerald-900/70 dark:text-emerald-400",
    blue: "dark:border-[#404040] dark:text-gray-300",
    emerald: "dark:border-emerald-900/70 dark:text-emerald-400",
    amber: "dark:border-amber-900/70 dark:text-amber-400",
  };

  const iconColors = {
    cyan: "text-emerald-600 dark:text-emerald-400",
    blue: "text-gray-600 dark:text-gray-300",
    emerald: "text-emerald-600 dark:text-emerald-300",
    amber: "text-amber-600 dark:text-amber-400",
  };

  return (
    <div className={`relative flex min-w-0 items-center overflow-hidden bg-gray-50 dark:bg-[#2A2A2A] ${lightColors[color]} ${darkColors[color]} border rounded-lg ${prominent ? "gap-3 px-3 py-3" : "gap-2.5 px-3 py-2"} transition-colors ${highlight ? "ring-1 ring-emerald-500/40" : ""}`}>
      {createElement(Icon, {
        size: prominent ? 20 : 17,
        className: `${iconColors[color]} shrink-0`,
      })}
      <div className="min-w-0 flex-1">
        <div className={`${prominent ? "text-xs" : "text-[10px]"} text-gray-600 dark:text-gray-400 font-semibold uppercase tracking-wide leading-tight`}>
          {label}
        </div>
        <div className={`${prominent ? "text-base md:text-lg" : "text-sm"} mt-0.5 font-bold text-gray-900 dark:text-white leading-tight break-words tabular-nums`}>
          {value}
        </div>
      </div>
      {highlight && (
        <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
      )}
    </div>
  );
}