"use client";
import { useState } from "react";
import { toggleMessageRead, deleteMessage } from "@/app/actions";

export default function MessagesTab({ messagesData }: { messagesData: any[] }) {
    const [messages, setMessages] = useState(messagesData);
    const unreadCount = messages.filter(m => !m.read).length;

    return (
        <div className="animate-fade-in">
            <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="admin-card text-center">
                    <p className="text-gray-500 text-sm font-semibold uppercase">Total / In</p>
                    <p className="text-3xl font-bold mt-2">{messages.length}</p>
                </div>
                <div className="admin-card text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[rgba(201,169,110,0.05)]"></div>
                    <p className="text-cyan-500 text-sm font-semibold uppercase relative">Non Lus</p>
                    <p className="text-3xl font-bold text-[var(--accent)] mt-2 relative">{unreadCount}</p>
                </div>
                <div className="admin-card text-center">
                    <p className="text-gray-500 text-sm font-semibold uppercase">Archives</p>
                    <p className="text-3xl font-bold text-gray-400 mt-2">{messages.length - unreadCount}</p>
                </div>
            </div>

            <div className="space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className={`admin-card flex gap-6 items-start transition-all ${msg.read ? 'opacity-70 bg-black/40' : 'border-l-4 border-l-[var(--accent)] bg-[rgba(10.8,9.9,25.5,0.2)] shadow-[0_8px_32px_var(--accent-glow)]'}`}>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${msg.read ? 'bg-white/5 text-gray-400' : 'bg-gradient-to-br from-[var(--accent)] to-[#00D4FF] text-black shadow-lg'}`}>
                            {msg.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`text-lg ${msg.read ? 'font-medium text-gray-300' : 'font-bold text-white'}`}>{msg.name}</h3>
                                <span className="text-xs mono text-gray-500 bg-white/5 px-2 py-1 rounded">
                                    {new Date(msg.createdAt).toLocaleDateString('fr-FR')}
                                </span>
                            </div>
                            <a href={`mailto:${msg.email}`} className="text-sm text-[var(--accent)] hover:underline mb-3 inline-block">{msg.email}</a>
                            {msg.subject && <div className="text-xs uppercase tracking-wider font-semibold text-[#00D4FF] mb-2">{msg.subject}</div>}
                            <p className={`text-sm leading-relaxed ${msg.read ? 'text-gray-400' : 'text-gray-300'}`}>{msg.message}</p>
                        </div>
                        <div className="flex flex-col gap-2 shrink-0">
                            <button onClick={async () => { await toggleMessageRead(msg.id); setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, read: !m.read } : m)); }} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${msg.read ? 'bg-white/5 hover:bg-[rgba(201,169,110,0.2)] text-gray-400 hover:text-[var(--accent)]' : 'bg-[rgba(201,169,110,0.2)] text-[var(--accent)] hover:bg-[rgba(201,169,110,0.4)]'}`} title={msg.read ? "Marquer comme non lu" : "Marquer comme lu"}>
                                <i className={`fa-solid ${msg.read ? 'fa-envelope' : 'fa-envelope-open'}`}></i>
                            </button>
                            <button onClick={async () => { await deleteMessage(msg.id); setMessages(prev => prev.filter(m => m.id !== msg.id)); }} className="w-10 h-10 rounded-xl bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 flex items-center justify-center transition-colors" title="Supprimer">
                                <i className="fa-solid fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

