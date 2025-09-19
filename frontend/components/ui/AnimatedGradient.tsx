'use client';

export default function AnimatedGradient() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          background: `
            radial-gradient(ellipse at top left, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at top right, rgba(147, 51, 234, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at bottom left, rgba(236, 72, 153, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at bottom right, rgba(34, 197, 94, 0.3) 0%, transparent 50%)
          `,
          backgroundSize: '100% 100%',
          animation: 'gradientShift 15s ease-in-out infinite',
        }}
      />
      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 0%, 100% 0%, 0% 100%, 100% 100%;
          }
          25% {
            background-position: 100% 0%, 0% 0%, 100% 100%, 0% 100%;
          }
          50% {
            background-position: 100% 100%, 0% 100%, 100% 0%, 0% 0%;
          }
          75% {
            background-position: 0% 100%, 100% 100%, 0% 0%, 100% 0%;
          }
        }
      `}</style>
    </div>
  );
}