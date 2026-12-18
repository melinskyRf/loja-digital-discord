import React, { useState } from 'react';
import { useReviews } from '../contexts/ReviewContext';
import { useAuth } from '../contexts/AuthContext';
import { Star } from 'lucide-react';
import toast from 'react-hot-toast';

interface ReviewFormProps {
  productId: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ productId }) => {
  const { addReview } = useReviews();
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Você precisa estar logado para avaliar!');
      return;
    }

    if (rating === 0) {
      toast.error('Selecione uma nota!');
      return;
    }

    if (comment.trim().length < 10) {
      toast.error('O comentário deve ter pelo menos 10 caracteres!');
      return;
    }

    setIsSubmitting(true);

    try {
      addReview({
        productId,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        rating,
        comment: comment.trim()
      });

      toast.success('Avaliação enviada! Aguarde aprovação.');
      setRating(0);
      setComment('');
    } catch (error) {
      toast.error('Erro ao enviar avaliação. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      {/* Rating */}
      <div>
        <label className="block text-sm font-medium mb-2">Sua Nota:</label>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className="p-1 transition-colors"
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              onClick={() => setRating(star)}
            >
              <Star
                className={`w-8 h-8 ${
                  star <= (hoveredRating || rating)
                    ? 'text-warning fill-current'
                    : 'text-border'
                }`}
              />
            </button>
          ))}
          <span className="ml-2 text-sm text-text-secondary">
            {rating > 0 && `${rating} de 5 estrelas`}
          </span>
        </div>
      </div>

      {/* Comment */}
      <div>
        <label htmlFor="comment" className="block text-sm font-medium mb-2">
          Seu Comentário:
        </label>
        <textarea
          id="comment"
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Conte sobre sua experiência com este produto..."
          className="input-field resize-none"
          maxLength={500}
        />
        <div className="text-right text-xs text-text-secondary mt-1">
          {comment.length}/500 caracteres
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || rating === 0 || comment.trim().length < 10}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center space-x-2">
            <div className="spinner"></div>
            <span>Enviando...</span>
          </span>
        ) : (
          'Enviar Avaliação'
        )}
      </button>
    </form>
  );
};

export default ReviewForm;