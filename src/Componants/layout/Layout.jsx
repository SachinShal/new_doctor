import React from 'react'
import HeaderTopBar from './HeaderTopBar'
import HeaderSection from './HeaderSection'
import FooterSection from './FooterSection'




export default function Layout({ children }) {
  return (
    <>
      <HeaderTopBar />
      <HeaderSection />
      <main>
        {children}
      </main>
      <FooterSection />

    </>
  )
}
