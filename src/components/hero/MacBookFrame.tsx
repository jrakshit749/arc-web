'use client';

interface MacBookFrameProps {
  children: React.ReactNode;
}

export function MacBookFrame({ children }: MacBookFrameProps) {
  return (
    <div className="relative w-full max-w-[680px] mx-auto">
      {/* Screen bezel */}
      <div className="relative bg-[#1a1a1a] rounded-t-[16px] border border-[#333] border-b-0 overflow-hidden">
        {/* Top bezel with notch */}
        <div className="relative h-8 bg-[#0a0a0a] flex items-end justify-center">
          {/* Notch shape */}
          <div className="relative">
            {/* Left curve */}
            <div className="absolute -left-2 bottom-0 w-2 h-2">
              <div className="w-full h-full bg-[#0a0a0a] rounded-br-full" />
              <div className="absolute inset-0 bg-[#1a1a1a] rounded-br-[8px]" style={{ clipPath: 'circle(100% at 100% 0%)' }} />
            </div>
            {/* Notch body */}
            <div className="w-[180px] h-[28px] bg-[#0a0a0a] rounded-b-[18px] flex items-center justify-center relative z-10">
              {/* Camera dot */}
              <div className="w-[6px] h-[6px] rounded-full bg-[#1a1a1a] ring-1 ring-[#2a2a2a]" />
            </div>
            {/* Right curve */}
            <div className="absolute -right-2 bottom-0 w-2 h-2">
              <div className="w-full h-full bg-[#0a0a0a] rounded-bl-full" />
              <div className="absolute inset-0 bg-[#1a1a1a] rounded-bl-[8px]" style={{ clipPath: 'circle(100% at 0% 0%)' }} />
            </div>
          </div>
        </div>

        {/* Screen area */}
        <div className="relative bg-[#0a0a0a] aspect-[16/10] flex flex-col items-center">
          {/* Fake menu bar */}
          <div className="w-full h-7 bg-[#1a1a1a]/50 flex items-center px-4 text-[10px] text-white/40">
            <div className="flex items-center gap-3">
              <span className="text-[11px]">&#63743;</span>
              <span>Finder</span>
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span>100%</span>
              <span>Wi-Fi</span>
              <span>Mon 10:00</span>
            </div>
          </div>

          {/* Desktop area - wallpaper gradient */}
          <div className="flex-1 w-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#0a0a1a] to-[#0a1a2e]" />
            {/* Dock */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-1 px-3 py-1.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-[6px]"
                  style={{
                    background: `linear-gradient(135deg, ${
                      ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#fd79a8', '#00cec9'][i]
                    }40, ${
                      ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#fd79a8', '#00cec9'][i]
                    }10)`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Island overlay - positioned at the notch */}
          <div className="absolute top-7 left-1/2 -translate-x-1/2 z-10">
            {children}
          </div>
        </div>
      </div>

      {/* Bottom hinge */}
      <div className="relative h-4 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-b-[4px]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-[3px] rounded-b bg-[#333]" />
      </div>

      {/* Base shadow */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-4 bg-black/30 blur-xl rounded-full" />
    </div>
  );
}
