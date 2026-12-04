"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  icon: LucideIcon | React.FC<{ className?: string }>;
  label: string;
  href: string;
  gradient: string;
  iconColor: string;
  iconHoverColor?: string;
}

export interface MenuBarProps
  extends Omit<HTMLMotionProps<"nav">, "children"> {
  items: MenuItem[];
  activeItem?: string;
  onItemClick?: (item: MenuItem) => void;
  isDarkTheme?: boolean;
}

const itemVariants = {
  initial: { rotateX: 0, opacity: 1 },
  hover: { rotateX: -90, opacity: 0 },
};

const backVariants = {
  initial: { rotateX: 90, opacity: 0 },
  hover: { rotateX: 0, opacity: 1 },
};

const glowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
      scale: {
        duration: 0.5,
        type: "spring" as const,
        stiffness: 300,
        damping: 25,
      },
    },
  },
};

const navGlowVariants = {
  initial: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const sharedTransition = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
  duration: 0.5,
};

export const MenuBar = React.forwardRef<HTMLElement, MenuBarProps>(
  (
    {
      className,
      items,
      activeItem,
      onItemClick,
      isDarkTheme = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.nav
        ref={ref}
        className={cn(
          "p-1.5 rounded-2xl bg-gradient-to-b from-white/90 to-white/70 backdrop-blur-xl border border-[#142D4E]/12 shadow-[0_8px_30px_rgba(7,18,34,0.08)] relative overflow-hidden",
          className
        )}
        initial="initial"
        whileHover="hover"
        {...props}
      >
        <motion.div
          className="absolute -inset-2 rounded-3xl z-0 pointer-events-none"
          style={{
            background: isDarkTheme
              ? "radial-gradient(circle, transparent 0%, rgba(242,140,40,0.28) 35%, rgba(20,45,78,0.28) 65%, transparent 100%)"
              : "radial-gradient(circle, transparent 0%, rgba(242,140,40,0.16) 35%, rgba(59,130,246,0.14) 65%, transparent 100%)",
          }}
          variants={navGlowVariants}
        />
        <ul className="flex items-center gap-1 relative z-10">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = item.label === activeItem;

            return (
              <motion.li key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() => onItemClick?.(item)}
                  className="block w-full cursor-pointer"
                >
                  <motion.div
                    className="block rounded-xl overflow-visible group relative"
                    style={{ perspective: "600px" }}
                    whileHover="hover"
                    initial="initial"
                  >
                    <motion.div
                      className="absolute inset-0 z-0 pointer-events-none"
                      variants={glowVariants}
                      animate={isActive ? "hover" : "initial"}
                      style={{
                        background: item.gradient,
                        opacity: isActive ? 1 : 0,
                        borderRadius: "16px",
                      }}
                    />
                    <motion.div
                      className={cn(
                        "flex items-center gap-2 px-3.5 py-2 relative z-10 bg-transparent transition-colors rounded-xl text-[13px] font-medium whitespace-nowrap",
                        isActive
                          ? "text-[#071222]"
                          : "text-[#142D4E]/75 group-hover:text-[#071222]"
                      )}
                      variants={itemVariants}
                      transition={sharedTransition}
                      style={{
                        transformStyle: "preserve-3d",
                        transformOrigin: "center bottom",
                      }}
                    >
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          isActive ? item.iconColor : "text-[#142D4E]",
                          item.iconHoverColor
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </motion.div>
                    <motion.div
                      className={cn(
                        "flex items-center gap-2 px-3.5 py-2 absolute inset-0 z-10 bg-transparent transition-colors rounded-xl text-[13px] font-medium whitespace-nowrap",
                        isActive
                          ? "text-[#071222]"
                          : "text-[#142D4E]/75 group-hover:text-[#071222]"
                      )}
                      variants={backVariants}
                      transition={sharedTransition}
                      style={{
                        transformStyle: "preserve-3d",
                        transformOrigin: "center top",
                        rotateX: 90,
                      }}
                    >
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          isActive ? item.iconColor : "text-[#142D4E]",
                          item.iconHoverColor
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>{item.label}</span>
                    </motion.div>
                  </motion.div>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </motion.nav>
    );
  }
);

MenuBar.displayName = "MenuBar";

