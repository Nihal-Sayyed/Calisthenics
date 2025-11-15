"use client"

import Link from "next/link"
import { usePathname, useRouter } from 'next/navigation'
import { Dumbbell, Calendar, TrendingUp, BookOpen, Home, Shield, LogOut, User } from 'lucide-react'
import { motion } from "framer-motion"
import { useAuth } from './auth-provider'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export function Navigation() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/workouts", label: "Workouts", icon: Calendar },
    { href: "/exercises", label: "Exercises", icon: BookOpen },
    { href: "/track", label: "Track", icon: Dumbbell },
    { href: "/progress", label: "Progress", icon: TrendingUp },
  ]

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  if (pathname === '/login' || pathname === '/signup') {
    return null
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 shadow-lg shadow-slate-900/20"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20"
            >
              <Dumbbell className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-xl font-bold text-white hidden sm:inline group-hover:text-emerald-400 transition-colors">
              Calisthenics Pro
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {links.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href

                return (
                  <Link key={link.href} href={link.href} className="relative">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300
                        ${isActive ? "text-white" : "text-slate-400 hover:text-white hover:bg-slate-800/50"}
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden md:inline">{link.label}</span>
                    </motion.div>
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg -z-10 shadow-lg shadow-emerald-500/30"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 text-slate-400 hover:text-white"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      user.role === 'admin' ? 'bg-blue-500/20' : 'bg-emerald-500/20'
                    }`}>
                      {user.role === 'admin' ? (
                        <Shield className="w-4 h-4 text-blue-400" />
                      ) : (
                        <User className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                    <span className="hidden sm:inline">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === 'admin' && (
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                      <Shield className="w-4 h-4 mr-2" />
                      Admin Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => router.push('/login')}
                className="bg-emerald-600 hover:bg-emerald-500"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
