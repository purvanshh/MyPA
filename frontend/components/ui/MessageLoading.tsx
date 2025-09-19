export default function MessageLoading() {
  return (
    <div className="flex items-center space-x-2 p-2">
      <div className="flex space-x-1">
        <div 
          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: '0ms' }}
        />
        <div 
          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
          style={{ animationDelay: '150ms' }}
        />
        <div 
          className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
          style={{ animationDelay: '300ms' }}
        />
      </div>
      <span className="text-sm text-muted-foreground animate-pulse">
        MyPA is thinking...
      </span>
    </div>
  );
}
