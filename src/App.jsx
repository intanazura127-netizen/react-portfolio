import React from 'react'
import { motion } from 'framer-motion'
import avatar from './assets/profile.jpg'

const Hero = () => (
  <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white">
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl text-center p-6">
      <motion.img src={avatar} alt="Avatar Intan Azhura" whileHover={{ scale: 1.03 }} className="w-36 h-36 rounded-full mx-auto mb-6 shadow-xl" />
      <h1 className="text-5xl font-extrabold mb-4">Hi, Saya Intan Azhura Bahraen</h1>
      <p className="text-xl opacity-90">Saya membangun interface dan pengalaman yang menyenangkan.</p>
      <div className="mt-8 flex justify-center gap-4">
        <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#projects" className="px-6 py-3 bg-white text-indigo-800 rounded-lg shadow-lg font-medium">klik disini</motion.a>
      </div>
    </motion.div>
  </section>)

const projects = [
  { id: 1, title: 'Project One', desc: 'A modern web app with animations.' },
  { id: 2, title: 'Project Two', desc: 'A performant SPA built with React.' },
  { id: 3, title: 'Project Three', desc: 'A design-driven marketing site.' }
]

const Projects = () => (
  <section id="projects" className="py-20 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article key={p.id} whileHover={{ y: -8 }} initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: i * 0.12 }} className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
            <div className="mt-4 flex gap-2">
              <button className="text-indigo-600 font-medium">Lihat</button>
              <button className="text-gray-500">Sumber</button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
)

const Contact = () => (
  <section className="py-20 bg-gradient-to-t from-gray-100 to-white">
    <div className="max-w-3xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="p-8 bg-white rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Let's Talk</h2>
        <form className="grid gap-4">
          <input className="border p-3 rounded" placeholder="nama kamu" />
          <input className="border p-3 rounded" placeholder="email kamu" />
          <textarea className="border p-3 rounded" placeholder="Pesan" rows="4" />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="bg-indigo-700 text-white px-4 py-2 rounded">Send</motion.button>
        </form>
      </motion.div>
    </div>
  </section>
)

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Hero />
      <Projects />
      <Contact />
      <footer className="py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} intan azhura</footer>
    </div>
  )
}
