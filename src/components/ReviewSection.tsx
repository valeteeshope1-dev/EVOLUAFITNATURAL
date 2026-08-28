import React, { useState } from 'react';
import { FacebookComment } from '../types';
import { MessageSquare, ThumbsUp, Send } from 'lucide-react';

interface ReviewSectionProps {
  id: string;
  defaultComments: FacebookComment[];
}

export const ReviewSection = React.memo(function ReviewSection({ id, defaultComments }: ReviewSectionProps) {
  const [comments, setComments] = useState<FacebookComment[]>(defaultComments);
  const [newCommentName, setNewCommentName] = useState<string>('');
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const handleLike = (commentId: string) => {
    if (likedIds.includes(commentId)) {
      // Unlike
      setLikedIds(likedIds.filter(id => id !== commentId));
      setComments(prev => prev.map(c => {
        if (c.id === commentId) return { ...c, likes: c.likes - 1 };
        if (c.replies) {
          return {
            ...c,
            replies: c.replies.map(r => r.id === commentId ? { ...r, likes: r.likes - 1 } : r)
          };
        }
        return c;
      }));
    } else {
      // Like
      setLikedIds([...likedIds, commentId]);
      setComments(prev => prev.map(c => {
        if (c.id === commentId) return { ...c, likes: c.likes + 1 };
        if (c.replies) {
          return {
            ...c,
            replies: c.replies.map(r => r.id === commentId ? { ...r, likes: r.likes + 1 } : r)
          };
        }
        return c;
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const added: FacebookComment = {
      id: `fb-user-${Date.now()}`,
      author: newCommentName,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      text: newCommentText,
      likes: 0,
      time: 'há poucos instantes'
    };

    setComments([added, ...comments]);
    setNewCommentName('');
    setNewCommentText('');
  };

  return (
    <div id={`fb-comment-root-${id}`} className="bg-white rounded-xl border border-slate-100/80 shadow-md p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2 sm:pb-3 mb-3 sm:mb-4">
        <h4 className="font-extrabold text-slate-800 text-sm sm:text-lg flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 sm:w-5 h-5 text-emerald-600 shrink-0" />
          Comentários do Facebook ({comments.length + 1})
        </h4>
        <span className="text-[10px] sm:text-xs text-slate-400 font-medium whitespace-nowrap">Os mais relevantes</span>
      </div>

      {/* User Input comment form */}
      <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200/40 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
        <span className="text-[10px] sm:text-xs font-bold text-slate-600 block mb-1.5 uppercase tracking-wider">Deixe seu depoimento ou dúvida</span>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-3">
          <input 
            type="text" 
            placeholder="Seu nome completo"
            value={newCommentName}
            onChange={(e) => setNewCommentName(e.target.value)}
            className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800 text-xs focus:outline-none focus:border-emerald-500"
            required
          />
          <div className="text-[9px] sm:text-xs text-slate-400 flex items-center leading-tight">
            * Publicado automático em tempo real.
          </div>
        </div>
        <textarea 
          placeholder="Escreva aqui se você já comprou ou pretende entrar no desafio..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          rows={2}
          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800 text-xs focus:outline-none focus:border-emerald-500 mb-2 resize-none"
          required
        ></textarea>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] sm:text-xs uppercase px-3.5 py-1.5 rounded-lg flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
          >
            Enviar Comentário <Send className="w-3 h-3 shrink-0" />
          </button>
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} id={`comment-node-${comment.id}`} className="flex gap-2.5 sm:gap-3">
            {/* Avatar */}
            <img 
              src={comment.avatar} 
              alt={comment.author} 
              loading="lazy"
              decoding="async"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-slate-100 flex-shrink-0"
              referrerPolicy="no-referrer"
            />
            {/* Body */}
            <div className="flex-grow">
              <div className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100 relative">
                <span className="font-extrabold text-[10.5px] sm:text-xs text-slate-800 block mb-0.5 hover:underline cursor-pointer">{comment.author}</span>
                <p className="text-slate-600 text-[11px] sm:text-xs md:text-sm leading-relaxed">{comment.text}</p>
                
                {comment.likes > 0 && (
                  <div className="absolute right-2 bottom-0 translate-y-1/2 bg-white border border-slate-100 shadow px-1 py-0.5 rounded-full flex items-center gap-0.5 text-[8.5px] text-slate-500 font-mono">
                    <ThumbsUp className="w-2 h-2 text-blue-500 fill-current" />
                    {comment.likes}
                  </div>
                )}
              </div>
              
              {/* Actions Footer */}
              <div className="flex items-center gap-3 text-[9.5px] sm:text-[10px] font-bold text-slate-400 mt-1 ml-1.5 font-mono">
                <button 
                  onClick={() => handleLike(comment.id)}
                  className={`hover:underline cursor-pointer ${likedIds.includes(comment.id) ? 'text-blue-500' : 'hover:text-slate-600'}`}
                >
                  Curtir
                </button>
                <span>•</span>
                <span className="font-medium text-slate-400">{comment.time}</span>
              </div>

              {/* Nested replies */}
              {comment.replies && comment.replies.map((reply) => (
                <div key={reply.id} id={`reply-node-${reply.id}`} className="flex gap-2 sm:gap-2.5 mt-3 pl-3 border-l-2 border-slate-100">
                  <img 
                    src={reply.avatar} 
                    alt={reply.author} 
                    loading="lazy"
                    decoding="async"
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-slate-100 flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-grow">
                    <div className="bg-slate-50 rounded-xl px-3 py-1.5 border border-slate-100 relative">
                      <span className="font-extrabold text-[10px] sm:text-xs text-slate-800 block mb-0.5 hover:underline cursor-pointer">{reply.author}</span>
                      <p className="text-slate-600 text-[10.5px] sm:text-xs leading-relaxed">{reply.text}</p>
                      
                      {reply.likes > 0 && (
                        <div className="absolute right-2 bottom-0 translate-y-1/2 bg-white border border-slate-100 shadow px-0.5 py-0.5 rounded-full flex items-center gap-0.5 text-[8px] text-slate-500 font-mono">
                          <ThumbsUp className="w-1.5 h-1.5 text-blue-500 fill-current" />
                          {reply.likes}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 mt-0.5 ml-1 font-mono">
                      <button 
                        onClick={() => handleLike(reply.id)}
                        className={`hover:underline cursor-pointer ${likedIds.includes(reply.id) ? 'text-blue-500' : 'hover:text-slate-600'}`}
                      >
                        Curtir
                      </button>
                      <span>•</span>
                      <span className="font-medium text-slate-400">{reply.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ReviewSection;
