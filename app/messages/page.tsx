"use strict";
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile, ArrowLeft, Check, CheckCheck } from "lucide-react";
import Link from "next/link";

// Mock Data
const contacts = [
    { id: 1, name: "Dr. Rakesh Kumar", role: "AI Professor", avatar: "👨‍🏫", status: "online", lastMessage: "Don't forget the assignment deadline.", time: "10:30 AM", unread: 2 },
    { id: 2, name: "Sejal Mishra", role: "Mentor", avatar: "👩‍💼", status: "offline", lastMessage: "Your leave application is approved.", time: "Yesterday", unread: 0 },
    { id: 3, name: "Accounts Dept", role: "Admin", avatar: "🏢", status: "online", lastMessage: "Fee receipt generator is down.", time: "Yesterday", unread: 0 },
    { id: 4, name: "Rahul Sharma", role: "Class Rep", avatar: "🧑‍🎓", status: "online", lastMessage: "Class is rescheduled to 2 PM.", time: "2 days ago", unread: 5 },
];

const messages = [
    { id: 1, sender: "them", text: "Hello Shaurya, how is your project coming along?", time: "10:00 AM" },
    { id: 2, sender: "me", text: "Hi Sir, it's going great! Almost finished with the UI.", time: "10:05 AM" },
    { id: 3, sender: "them", text: "Excellent. Don't forget the assignment deadline is this Friday.", time: "10:30 AM" },
];

export default function MessagesPage() {
    const [selectedContact, setSelectedContact] = useState(contacts[0]);
    const [msgInput, setMsgInput] = useState("");
    const [chatHistory, setChatHistory] = useState(messages);

    const handleSend = () => {
        if (!msgInput.trim()) return;
        setChatHistory([...chatHistory, { id: Date.now(), sender: "me", text: msgInput, time: "Now" }]);
        setMsgInput("");
    };

    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans flex relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Sidebar (Contacts) */}
            <div className="w-full md:w-80 border-r border-white/5 flex flex-col z-10 bg-[#050608]/90 backdrop-blur-xl">
                <div className="p-4 border-b border-white/5">
                    <div className="flex items-center gap-2 mb-4">
                        <Link href="/">
                            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                                <ArrowLeft className="w-5 h-5 text-gray-400" />
                            </button>
                        </Link>
                        <h1 className="text-xl font-bold text-white">Messages</h1>
                    </div>
                    <div className="relative">
                        <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            className="w-full bg-[#13151A] border border-white/10 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {contacts.map(contact => (
                        <motion.div
                            key={contact.id}
                            onClick={() => setSelectedContact(contact)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-3 rounded-xl cursor-pointer flex items-center gap-3 transition-colors ${selectedContact.id === contact.id ? 'bg-blue-600/10 border border-blue-500/20' : 'hover:bg-white/5 border border-transparent'}`}
                        >
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-lg shadow-inner">
                                    {contact.avatar}
                                </div>
                                {contact.status === "online" && (
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#050608] rounded-full"></div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <h3 className={`text-sm font-semibold truncate ${selectedContact.id === contact.id ? 'text-blue-400' : 'text-gray-200'}`}>{contact.name}</h3>
                                    <span className="text-[10px] text-gray-500">{contact.time}</span>
                                </div>
                                <p className="text-xs text-gray-400 truncate">{contact.lastMessage}</p>
                            </div>
                            {contact.unread > 0 && (
                                <div className="min-w-[18px] h-[18px] rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white px-1">
                                    {contact.unread}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="hidden md:flex flex-1 flex-col z-10 bg-[#0B0E14]/50 backdrop-blur-sm">
                {/* Chat Header */}
                <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#050608]/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-lg">
                            {selectedContact.avatar}
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white">{selectedContact.name}</h2>
                            <p className="text-xs text-blue-400">{selectedContact.role} • {selectedContact.status}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                        <button className="hover:text-white transition-colors"><Phone className="w-5 h-5" /></button>
                        <button className="hover:text-white transition-colors"><Video className="w-5 h-5" /></button>
                        <div className="h-4 w-px bg-white/10"></div>
                        <button className="hover:text-white transition-colors"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                </div>

                {/* Messages List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {chatHistory.map((msg, idx) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`max-w-[70%] rounded-2xl p-4 ${msg.sender === "me" ? "bg-blue-600/20 border border-blue-500/20 text-blue-100 rounded-tr-none" : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-none"}`}>
                                <p className="text-sm leading-relaxed">{msg.text}</p>
                                <div className={`flex items-center gap-1 mt-1 justify-end opacity-60 text-[10px]`}>
                                    <span>{msg.time}</span>
                                    {msg.sender === "me" && <CheckCheck className="w-3 h-3" />}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/5 bg-[#050608]/80">
                    <div className="max-w-4xl mx-auto flex items-center gap-3 bg-[#13151A] border border-white/10 rounded-2xl px-4 py-2 focus-within:border-blue-500/50 transition-colors">
                        <button className="p-2 rounded-full hover:bg-white/5 text-gray-400 transition-colors">
                            <Paperclip className="w-5 h-5" />
                        </button>
                        <input
                            type="text"
                            className="flex-1 bg-transparent border-none outline-none text-white text-sm py-2 placeholder:text-gray-500"
                            placeholder="Type a message..."
                            value={msgInput}
                            onChange={(e) => setMsgInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button className="p-2 rounded-full hover:bg-white/5 text-gray-400 transition-colors">
                            <Smile className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleSend}
                            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition-all active:scale-95"
                        >
                            <Send className="w-4 h-4 ml-0.5" />
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
