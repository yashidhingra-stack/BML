import React, { useState } from 'react';
import { testimonialsData } from '../data/testimonials';
import { Testimonial } from '../types';
import { Star, Quote, CheckCircle2, MessageSquarePlus, X, Send } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(testimonialsData);
  const [showReviewModal, setShowReviewModal] = useState(false);

  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    location: '',
    comment: '',
    rating: 5,
  });

  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const created: Testimonial = {
      id: `t-${Date.now()}`,
      name: newReview.name,
      role: newReview.role || 'Customer',
      location: newReview.location || 'Local Resident',
      rating: newReview.rating,
      comment: newReview.comment,
      date: 'Just now',
      verifiedBuilder: true,
    };

    setReviews([created, ...reviews]);
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setShowReviewModal(false);
      setNewReview({ name: '', role: '', location: '', comment: '', rating: 5 });
    }, 2000);
  };

  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Customer Feedback
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Customer <span className="text-amber-400">Testimonials</span>
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base">
              See what builders, contractors, civil engineers, and homeowners say about BML concrete quality and delivery speed.
            </p>
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="self-start md:self-auto bg-slate-900 hover:bg-slate-800 text-amber-400 font-semibold px-5 py-2.5 rounded-xl border border-amber-500/30 transition-colors flex items-center gap-2 text-sm shrink-0"
          >
            <MessageSquarePlus className="w-4 h-4" />
            Submit Your Feedback
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4 hover:border-amber-500/30 transition-all"
            >
              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-xs sm:text-sm italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    {rev.name}
                    {rev.verifiedBuilder && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" title="Verified Customer" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {rev.role} • {rev.location}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">{rev.date}</div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 relative shadow-2xl text-white">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-2">Leave a Review for BML</h3>
            <p className="text-xs text-slate-400 mb-4">
              Share your experience with BML interlocking tiles and paver blocks.
            </p>

            {reviewSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-amber-400 mx-auto" />
                <div className="font-bold text-lg text-white">Thank You For Your Review!</div>
                <div className="text-xs text-slate-400">Your feedback has been published on BML official website.</div>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Role / Profession</label>
                    <input
                      type="text"
                      value={newReview.role}
                      onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                      placeholder="e.g. Contractor / Builder"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">Location</label>
                    <input
                      type="text"
                      value={newReview.location}
                      onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                      placeholder="e.g. Mohali, Punjab"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Your Comments / Experience *</label>
                  <textarea
                    required
                    rows={3}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Describe tile quality, finish, and delivery experience..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  Post Review
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
