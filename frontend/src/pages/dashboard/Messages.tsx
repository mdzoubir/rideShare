import React from 'react';
// Messages component
import Button from '../../components/common/Button';

const Messages: React.FC = () => {
  return (
    <div className="h-[calc(100vh-12rem)] flex flex-col">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Messages</h1>
      <div className="bg-white flex-1 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row overflow-hidden">
        {/* Sidebar */}
        <div className="w-full sm:w-1/3 border-b sm:border-b-0 sm:border-r border-slate-200 flex flex-col">
          <div className="p-4 border-b border-slate-200">
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full bg-slate-100 border-transparent rounded-md px-3 py-2 text-sm focus:bg-white focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-brand-50 cursor-pointer">
              <div className="h-10 w-10 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">JD</div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h4 className="text-sm font-semibold text-slate-900 truncate">John Doe</h4>
                  <span className="text-xs text-brand-600">10:42 AM</span>
                </div>
                <p className="text-xs text-slate-500 truncate">Is the car available this weekend?</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Chat Area */}
        <div className="hidden sm:flex flex-1 flex-col bg-slate-50">
          <div className="p-4 bg-white border-b border-slate-200 flex items-center gap-3">
            <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">JD</div>
            <div>
              <h3 className="font-semibold text-slate-900">John Doe</h3>
              <p className="text-xs text-slate-500">Inquiry about Tesla Model 3</p>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[80%] shadow-sm">
                <p className="text-sm text-slate-700">Hi! I saw your Tesla Model 3 and I'm interested in renting it this weekend. Is it still available?</p>
                <span className="text-[10px] text-slate-400 mt-1 block">10:42 AM</span>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
              />
              <Button>Send</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
