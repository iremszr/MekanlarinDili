import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {

  const imgSource = post.imageUrl || post.ImageUrl;
  
  const fallbackImg = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800";

  return (
    <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
      <div style={{ height: '200px', overflow: 'hidden', backgroundColor: '#eee' }}>
        <img 
          src={imgSource || fallbackImg} 
          className="w-100 h-100" 
          style={{ objectFit: 'cover' }} 
          alt={post.title} 
          onError={(e) => { e.target.src = fallbackImg; }} 
        />
      </div>
      <div className="card-body p-3">
        <h6 className="fw-bold mb-2" style={{ color: '#4a3f35' }}>{post.title}</h6>
        <p className="text-muted small mb-3" style={{ 
          display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical',
          overflow: 'hidden', height: '2.5em'
        }}>
          {post.content}
        </p>
        <Link to={`/post/${post.id}`} className="btn btn-sm w-100 py-2" style={{ backgroundColor: '#4a3f35', color: 'white', borderRadius: '8px' }}>
          DEVAMINI OKU...
        </Link>
      </div>
    </div>
  );
};

export default PostCard;