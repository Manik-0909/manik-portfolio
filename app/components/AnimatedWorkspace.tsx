import { motion, easeInOut, easeOut } from 'framer-motion';
import { useTheme } from './ThemeProvider';

export function AnimatedWorkspace() {
  const { theme } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easeOut
      }
    }
  };

  const breathingVariants = {
    animate: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: easeInOut
      }
    }
  };

  const headBobVariants = {
    animate: {
      y: [-1, 1, -1],
      rotate: [-1, 1, -1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: easeInOut
      }
    }
  };

  const screenGlowVariants = {
    animate: {
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: easeInOut
      }
    }
  };

  const typingVariants = {
    animate: {
      y: [-0.5, 0.5, -0.5],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: easeInOut
      }
    }
  };

  const isDark = theme === 'dark';

  return (
    <motion.div
      className="relative w-full h-96 flex items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <svg
        width="400"
        height="300"
        viewBox="0 0 400 300"
        className="w-full h-full max-w-md"
      >
        {/* Background elements */}
        <motion.rect
          width="400"
          height="300"
          fill="transparent"
          variants={itemVariants}
        />

        {/* Desk */}
        <motion.rect
          x="50"
          y="180"
          width="300"
          height="15"
          rx="3"
          fill={isDark ? '#374151' : '#6B7280'}
          variants={itemVariants}
        />
        
        {/* Desk legs */}
        <motion.rect
          x="60"
          y="195"
          width="8"
          height="60"
          fill={isDark ? '#374151' : '#6B7280'}
          variants={itemVariants}
        />
        <motion.rect
          x="332"
          y="195"
          width="8"
          height="60"
          fill={isDark ? '#374151' : '#6B7280'}
          variants={itemVariants}
        />

        {/* Enhanced Chair */}
        <motion.g variants={itemVariants}>
          {/* Chair base */}
          <motion.ellipse
            cx="150"
            cy="195"
            rx="28"
            ry="10"
            fill={isDark ? '#4B5563' : '#9CA3AF'}
          />
          {/* Chair back */}
          <motion.rect
            x="135"
            y="140"
            width="30"
            height="45"
            rx="15"
            fill={isDark ? '#4B5563' : '#9CA3AF'}
          />
          {/* Chair cushion */}
          <motion.ellipse
            cx="150"
            cy="170"
            rx="22"
            ry="8"
            fill={isDark ? '#6B7280' : '#D1D5DB'}
          />
          {/* Chair armrests */}
          <motion.rect
            x="120"
            y="160"
            width="8"
            height="20"
            rx="4"
            fill={isDark ? '#4B5563' : '#9CA3AF'}
          />
          <motion.rect
            x="172"
            y="160"
            width="8"
            height="20"
            rx="4"
            fill={isDark ? '#4B5563' : '#9CA3AF'}
          />
        </motion.g>

        {/* Enhanced Person */}
        <motion.g variants={itemVariants}>
          {/* Legs */}
          <motion.rect
            x="140"
            y="170"
            width="8"
            height="25"
            rx="4"
            fill={isDark ? '#1E3A8A' : '#2563EB'}
            variants={breathingVariants}
            animate="animate"
          />
          <motion.rect
            x="152"
            y="170"
            width="8"
            height="25"
            rx="4"
            fill={isDark ? '#1E3A8A' : '#2563EB'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Feet */}
          <motion.ellipse
            cx="144"
            cy="200"
            rx="6"
            ry="3"
            fill={isDark ? '#92400E' : '#D97706'}
            variants={breathingVariants}
            animate="animate"
          />
          <motion.ellipse
            cx="156"
            cy="200"
            rx="6"
            ry="3"
            fill={isDark ? '#92400E' : '#D97706'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Body/Torso */}
          <motion.rect
            x="138"
            y="135"
            width="24"
            height="38"
            rx="12"
            fill={isDark ? '#60A5FA' : '#3B82F6'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Head */}
          <motion.circle
            cx="150"
            cy="120"
            r="14"
            fill={isDark ? '#FCD34D' : '#F59E0B'}
            variants={headBobVariants}
            animate="animate"
          />
          
          {/* Hair */}
          <motion.path
            d="M 136 115 Q 150 105 164 115 Q 160 108 150 108 Q 140 108 136 115"
            fill={isDark ? '#92400E' : '#B45309'}
            variants={headBobVariants}
            animate="animate"
          />
          
          {/* Eyes */}
          <motion.circle
            cx="146"
            cy="118"
            r="1.5"
            fill={isDark ? '#1F2937' : '#374151'}
            variants={headBobVariants}
            animate="animate"
          />
          <motion.circle
            cx="154"
            cy="118"
            r="1.5"
            fill={isDark ? '#1F2937' : '#374151'}
            variants={headBobVariants}
            animate="animate"
          />
          
          {/* Nose */}
          <motion.circle
            cx="150"
            cy="122"
            r="0.8"
            fill={isDark ? '#F59E0B' : '#D97706'}
            variants={headBobVariants}
            animate="animate"
          />
          
          {/* Mouth */}
          <motion.path
            d="M 147 125 Q 150 127 153 125"
            stroke={isDark ? '#1F2937' : '#374151'}
            strokeWidth="1"
            fill="none"
            variants={headBobVariants}
            animate="animate"
          />
          
          {/* Left Arm */}
          <motion.rect
            x="120"
            y="145"
            width="12"
            height="20"
            rx="6"
            fill={isDark ? '#60A5FA' : '#3B82F6'}
            transform="rotate(-15 126 155)"
            variants={typingVariants}
            animate="animate"
          />
          
          {/* Left Hand */}
          <motion.circle
            cx="124"
            cy="168"
            r="4"
            fill={isDark ? '#FCD34D' : '#F59E0B'}
            variants={typingVariants}
            animate="animate"
          />
          
          {/* Right Arm */}
          <motion.rect
            x="168"
            y="145"
            width="12"
            height="20"
            rx="6"
            fill={isDark ? '#60A5FA' : '#3B82F6'}
            transform="rotate(15 174 155)"
            variants={typingVariants}
            animate="animate"
          />
          
          {/* Right Hand */}
          <motion.circle
            cx="176"
            cy="168"
            r="4"
            fill={isDark ? '#FCD34D' : '#F59E0B'}
            variants={typingVariants}
            animate="animate"
          />
        </motion.g>

        {/* Enhanced Laptop */}
        <motion.g variants={itemVariants}>
          {/* Laptop base */}
          <motion.rect
            x="110"
            y="170"
            width="80"
            height="10"
            rx="5"
            fill={isDark ? '#1F2937' : '#374151'}
          />
          
          {/* Laptop keyboard area */}
          <motion.rect
            x="115"
            y="172"
            width="70"
            height="6"
            rx="2"
            fill={isDark ? '#111827' : '#1F2937'}
          />
          
          {/* Keyboard keys */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <motion.rect
              key={i}
              x={120 + i * 8}
              y="174"
              width="6"
              height="2"
              rx="0.5"
              fill={isDark ? '#374151' : '#6B7280'}
              animate={{
                opacity: [0.7, 1, 0.7],
                transition: {
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.1
                }
              }}
            />
          ))}
          
          {/* Laptop screen */}
          <motion.rect
            x="115"
            y="115"
            width="70"
            height="55"
            rx="4"
            fill={isDark ? '#111827' : '#1F2937'}
          />
          
          {/* Screen bezel */}
          <motion.rect
            x="118"
            y="118"
            width="64"
            height="49"
            rx="2"
            fill={isDark ? '#000000' : '#111827'}
          />
          
          {/* Screen content */}
          <motion.rect
            x="120"
            y="120"
            width="60"
            height="45"
            rx="2"
            fill={isDark ? '#065F46' : '#10B981'}
            variants={screenGlowVariants}
            animate="animate"
          />
          
          {/* Code lines with blinking cursor */}
          <motion.rect x="125" y="125" width="30" height="1.5" fill={isDark ? '#34D399' : '#059669'} />
          <motion.rect x="125" y="130" width="45" height="1.5" fill={isDark ? '#34D399' : '#059669'} />
          <motion.rect x="125" y="135" width="25" height="1.5" fill={isDark ? '#34D399' : '#059669'} />
          <motion.rect x="125" y="140" width="40" height="1.5" fill={isDark ? '#34D399' : '#059669'} />
          
          {/* Blinking cursor */}
          <motion.rect
            x="167"
            y="140"
            width="1"
            height="1.5"
            fill={isDark ? '#34D399' : '#059669'}
            animate={{
              opacity: [1, 0, 1],
              transition: {
                duration: 1,
                repeat: Infinity
              }
            }}
          />
        </motion.g>

        {/* External Monitor */}
        <motion.g variants={itemVariants}>
          {/* Monitor stand */}
          <motion.rect
            x="268"
            y="172"
            width="18"
            height="18"
            rx="2"
            fill={isDark ? '#374151' : '#6B7280'}
          />
          <motion.rect
            x="260"
            y="185"
            width="35"
            height="4"
            rx="2"
            fill={isDark ? '#374151' : '#6B7280'}
          />
          
          {/* Monitor screen */}
          <motion.rect
            x="225"
            y="95"
            width="95"
            height="80"
            rx="6"
            fill={isDark ? '#111827' : '#1F2937'}
          />
          
          {/* Monitor bezel */}
          <motion.rect
            x="230"
            y="100"
            width="85"
            height="70"
            rx="4"
            fill={isDark ? '#000000' : '#111827'}
          />
          
          {/* Monitor content */}
          <motion.rect
            x="235"
            y="105"
            width="75"
            height="60"
            rx="3"
            fill={isDark ? '#1E3A8A' : '#3B82F6'}
            variants={screenGlowVariants}
            animate="animate"
          />
          
          {/* Browser window */}
          <motion.rect x="240" y="110" width="65" height="2" fill={isDark ? '#60A5FA' : '#DBEAFE'} />
          <motion.rect x="240" y="115" width="45" height="1.5" fill={isDark ? '#93C5FD' : '#BFDBFE'} />
          <motion.rect x="240" y="120" width="60" height="1.5" fill={isDark ? '#93C5FD' : '#BFDBFE'} />
          <motion.rect x="240" y="125" width="35" height="1.5" fill={isDark ? '#93C5FD' : '#BFDBFE'} />
          <motion.rect x="240" y="130" width="55" height="1.5" fill={isDark ? '#93C5FD' : '#BFDBFE'} />
        </motion.g>

        {/* Connection cable with animation */}
        <motion.path
          d="M 190 175 Q 205 185 Q 220 180 225 172"
          stroke={isDark ? '#6B7280' : '#9CA3AF'}
          strokeWidth="2"
          fill="none"
          variants={itemVariants}
          animate={{
            pathLength: [0.8, 1, 0.8],
            transition: {
              duration: 3,
              repeat: Infinity,
              ease: easeInOut
            }
          }}
        />

        {/* Enhanced Coffee cup */}
        <motion.g variants={itemVariants}>
          <motion.ellipse
            cx="320"
            cy="175"
            rx="10"
            ry="4"
            fill={isDark ? '#92400E' : '#D97706'}
            variants={breathingVariants}
            animate="animate"
          />
          <motion.rect
            x="310"
            y="160"
            width="20"
            height="17"
            rx="3"
            fill={isDark ? '#92400E' : '#D97706'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Coffee handle */}
          <motion.path
            d="M 330 165 Q 335 165 335 170 Q 335 175 330 175"
            stroke={isDark ? '#92400E' : '#D97706'}
            strokeWidth="2"
            fill="none"
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Coffee liquid */}
          <motion.rect
            x="312"
            y="162"
            width="16"
            height="12"
            rx="2"
            fill={isDark ? '#451A03' : '#78350F'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Enhanced Coffee steam */}
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M ${316 + i * 3} 160 Q ${318 + i * 3} 155 ${316 + i * 3} 150 Q ${314 + i * 3} 145 ${316 + i * 3} 140`}
              stroke={isDark ? '#D1D5DB' : '#9CA3AF'}
              strokeWidth="1"
              fill="none"
              variants={{
                animate: {
                  opacity: [0.3, 0.8, 0.3],
                  y: [-1, 1, -1],
                  transition: {
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    ease: easeInOut,
                    delay: i * 0.4
                  }
                }
              }}
              animate="animate"
            />
          ))}
        </motion.g>

        {/* Enhanced Plant */}
        <motion.g variants={itemVariants}>
          <motion.rect
            x="75"
            y="168"
            width="14"
            height="10"
            rx="2"
            fill={isDark ? '#92400E' : '#D97706'}
            variants={breathingVariants}
            animate="animate"
          />
          
          {/* Multiple leaves */}
          <motion.ellipse
            cx="82"
            cy="155"
            rx="8"
            ry="15"
            fill={isDark ? '#16A34A' : '#22C55E'}
            variants={{
              animate: {
                scale: [1, 1.05, 1],
                rotate: [-2, 2, -2],
                transition: {
                  duration: 4,
                  repeat: Infinity,
                  ease: easeInOut
                }
              }
            }}
            animate="animate"
          />
          <motion.ellipse
            cx="88"
            cy="152"
            rx="6"
            ry="12"
            fill={isDark ? '#16A34A' : '#22C55E'}
            variants={{
              animate: {
                scale: [1, 1.08, 1],
                rotate: [2, -2, 2],
                transition: {
                  duration: 3.5,
                  repeat: Infinity,
                  ease: easeInOut,
                  delay: 0.5
                }
              }
            }}
            animate="animate"
          />
          <motion.ellipse
            cx="76"
            cy="158"
            rx="5"
            ry="10"
            fill={isDark ? '#16A34A' : '#22C55E'}
            variants={{
              animate: {
                scale: [1, 1.06, 1],
                rotate: [-1, 3, -1],
                transition: {
                  duration: 3.8,
                  repeat: Infinity,
                  ease: easeInOut,
                  delay: 1
                }
              }
            }}
            animate="animate"
          />
        </motion.g>

        {/* Enhanced floating particles */}
        {[
          { x: 100, y: 80, size: 2, color: isDark ? '#60A5FA' : '#3B82F6', delay: 0 },
          { x: 350, y: 60, size: 1.5, color: isDark ? '#34D399' : '#10B981', delay: 1 },
          { x: 80, y: 50, size: 1, color: isDark ? '#F59E0B' : '#D97706', delay: 2 },
          { x: 320, y: 40, size: 1.2, color: isDark ? '#EC4899' : '#DB2777', delay: 1.5 }
        ].map((particle, index) => (
          <motion.circle
            key={index}
            cx={particle.x}
            cy={particle.y}
            r={particle.size}
            fill={particle.color}
            variants={{
              animate: {
                y: [0, -20, 0],
                x: [0, Math.sin(index) * 5, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1],
                transition: {
                  duration: 4 + index * 0.5,
                  repeat: Infinity,
                  ease: easeInOut,
                  delay: particle.delay
                }
              }
            }}
            animate="animate"
          />
        ))}
      </svg>
    </motion.div>
  );
}