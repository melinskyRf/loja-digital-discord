import React from 'react';
import { Star, CheckCircle } from 'lucide-react';

interface TestimonialProps {
  testimonial: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    comment: string;
    verified: boolean;
  };
}

const TestimonialCard: React.FC<TestimonialProps> = ({ testimonial }) => {
  return (
    <div className="card">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-text">{testimonial.name}</h4>
            {testimonial.verified && (
              <CheckCircle className="w-4 h-4 text-success" title="Cliente verificado" />
            )}
          </div>
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < testimonial.rating
                    ? 'text-warning fill-current'
                    : 'text-border'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-text-secondary italic">
        "{testimonial.comment}"
      </p>
    </div>
  );
};

export default TestimonialCard;