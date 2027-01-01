'use client'
import React from 'react'
import { useI18n } from "@/i18n/I18nProvider";

const Footer = () => {
  const { dict } = useI18n();
  return (
    <div className='bg-green-900/20 p-5'>
      <h1 className='text-md text-white/70 text-center '>© {new Date().getFullYear()} David Pol Sánchez. {dict.footer.rights}</h1>
    </div>
  )
}

export default Footer
