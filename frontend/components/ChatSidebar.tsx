import { cn } from '@/lib/utils';
import { useLiveQuery } from 'dexie-react-hooks';
import { X, Menu, Settings } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import APIKeyForm from './APIKeyForm';
import { Button, buttonVariants } from './ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog';
import { deleteThread, getThreads } from '@/frontend/dexie/queries';

interface ChatSidebarProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function ChatSidebar({ isVisible, onClose }: ChatSidebarProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const threads = useLiveQuery(() => getThreads(), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === 'o'
      ) {
        e.preventDefault();
        navigate('/chat');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <>
      {isVisible && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed right-0 top-0 h-full w-80 bg-background border-l z-50 transform transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex flex-col h-full p-2'>
          <Header onClose={onClose} />
          <div className='flex-1 overflow-hidden'>
            <div className='h-full overflow-y-auto no-scrollbar space-y-2 py-2'>
              {threads?.map((thread) => {
                return (
                  <div
                    key={thread.id}
                    className={cn(
                      'cursor-pointer group/thread h-9 flex items-center px-2 py-1 rounded-[8px] overflow-hidden w-full hover:bg-secondary',
                      id === thread.id && 'bg-secondary'
                    )}
                    onClick={() => {
                      if (id === thread.id) {
                        return;
                      }
                      navigate(`/chat/${thread.id}`);
                      onClose(); // Close sidebar after navigation
                    }}
                  >
                    <span className='truncate block'>{thread.title}</span>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='hidden group-hover/thread:flex ml-auto h-7 w-7'
                      onClick={async (event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        await deleteThread(thread.id);
                        navigate(`/chat`);
                      }}
                    >
                      <X size={16} />
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
          <Footer />
        </div>
      </aside>
    </>
  );
}

function PureHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className='flex flex-col gap-4 pb-4 border-b'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold'>
          MyPA<span className=''></span>
        </h1>
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <Link
        to='/chat'
        className={buttonVariants({
          variant: 'default',
          className: 'w-full',
        })}
        onClick={onClose} // Close sidebar after creating new chat
      >
        New Chat
      </Link>
    </div>
  );
}

const Header = memo(PureHeader);

const PureFooter = () => {
  return (
    <div className='pt-4 border-t'>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant='outline' className='w-full'>
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </DialogTrigger>
        <DialogTitle />
        <DialogContent className='p-0'>
          <APIKeyForm />
        </DialogContent>
      </Dialog>
    </div>
  );
};

const Footer = memo(PureFooter);

// Export a trigger button component
export function ChatSidebarTrigger({ 
  isVisible, 
  onClick 
}: { 
  isVisible: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      onClick={onClick}
      variant="outline"
      size="icon"
      className="h-8 w-8"
      aria-label={isVisible ? "Close chat history" : "Open chat history"}
    >
      <Menu className="h-4 w-4" />
    </Button>
  );
}
