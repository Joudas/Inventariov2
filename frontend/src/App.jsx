import LoginPage from "./pages/login/LoginPage"
function App() {
  return <LoginPage/>
  // return (
  //   <main className="min-h-screen bg-slate-950 text-slate-100">
  //     <div className="mx-auto grid min-h-screen w-full max-w-7xl lg:grid-cols-2">
  //       <section className="hidden lg:flex flex-col justify-between border-r border-slate-800 bg-gradient-to-br from-indigo-600/20 via-slate-950 to-cyan-500/10 p-12">
  //         <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/10 px-4 py-1 text-sm font-medium text-indigo-200">
  //           Inventario v2
  //         </div>

  //         <div className="space-y-6">
  //           <h1 className="text-5xl font-semibold leading-tight text-white">
  //             Gestiona tu inventario con una experiencia simple y clara.
  //           </h1>
  //           <p className="max-w-lg text-slate-300">
  //             Vista estática de acceso. Luego se conectará al backend con JWT y
  //             control de sesión.
  //           </p>
  //         </div>

  //         <p className="text-sm text-slate-400">© {new Date().getFullYear()} Inventario v2</p>
  //       </section>

  //       <section className="flex items-center justify-center p-6 sm:p-10">
  //         <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-black/30 backdrop-blur">
  //           <div className="mb-8 space-y-2">
  //             <h2 className="text-3xl font-semibold text-white">Iniciar sesión</h2>
  //             <p className="text-sm text-slate-400">
  //               Ingresa tus credenciales para continuar.
  //             </p>
  //           </div>

  //           <form className="space-y-5">
  //             <div className="space-y-2">
  //               <label htmlFor="email" className="text-sm font-medium text-slate-200">
  //                 Correo electrónico
  //               </label>
  //               <input
  //                 id="email"
  //                 name="email"
  //                 type="email"
  //                 placeholder="admin@admin.com"
  //                 className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
  //               />
  //             </div>

  //             <div className="space-y-2">
  //               <label htmlFor="password" className="text-sm font-medium text-slate-200">
  //                 Contraseña
  //               </label>
  //               <input
  //                 id="password"
  //                 name="password"
  //                 type="password"
  //                 placeholder="••••••••"
  //                 className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
  //               />
  //             </div>

  //             <div className="flex items-center justify-between text-sm">
  //               <label className="inline-flex items-center gap-2 text-slate-300">
  //                 <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-500" />
  //                 Recuérdame
  //               </label>
  //               <a href="#" className="font-medium text-indigo-300 hover:text-indigo-200">
  //                 ¿Olvidaste tu contraseña?
  //               </a>
  //             </div>

  //             <button
  //               type="button"
  //               className="w-full rounded-xl bg-indigo-500 px-4 py-3 font-semibold text-white transition hover:bg-indigo-400"
  //             >
  //               Entrar
  //             </button>
  //           </form>
  //         </div>
  //       </section>
  //     </div>
  //   </main>
  // )
}

export default App
