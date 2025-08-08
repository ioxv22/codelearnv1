import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';

const VideoPlayer = ({ videoUrl, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!videoUrl) return null;

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden mb-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
        <h3 className="text-white font-semibold flex items-center">
          <Play className="w-5 h-5 mr-2" />
          فيديو تعليمي: {title}
        </h3>
      </div>
      
      <div className="relative">
        <div className="aspect-video">
          <iframe
            src={videoUrl}
            title={title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        
        {/* تحكم مخصص (اختياري) */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-2 space-x-reverse">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
              
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
            
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-gray-800">
        <div className="flex items-center justify-between text-sm text-gray-300">
          <span>🎥 فيديو تعليمي تفاعلي</span>
          <span>📺 جودة عالية</span>
        </div>
        
        <div className="mt-2 text-xs text-gray-400">
          💡 نصيحة: يمكنك تشغيل الفيديو بسرعات مختلفة من إعدادات YouTube
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;