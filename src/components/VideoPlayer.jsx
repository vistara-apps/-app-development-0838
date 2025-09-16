import React, { useState } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'

function VideoPlayer({ videoUrl, variant = 'default' }) {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayPause = () => {
    const video = document.getElementById('pitch-video')
    if (video) {
      if (isPlaying) {
        video.pause()
      } else {
        video.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className={`relative bg-black rounded-lg overflow-hidden ${
      variant === 'withControls' ? 'group' : ''
    }`}>
      <video
        id="pitch-video"
        src={videoUrl}
        className="w-full h-auto"
        controls={variant === 'withControls'}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      
      {variant === 'default' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={handlePlayPause}
            className="w-16 h-16 bg-black/70 hover:bg-black/80 rounded-full flex items-center justify-center transition-colors group"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
            ) : (
              <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform" />
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer