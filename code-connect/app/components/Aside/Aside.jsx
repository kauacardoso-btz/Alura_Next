import React from 'react'
import styles from './aside.module.css'
import Image from 'next/image'

export const Aside = () => {
    return (
        <aside className={styles.aside}>
            {/* <img src="/logo.png" alt="Logo Code Connect" /> */}
            <Image
                src='/logo1.png'
                alt='Logo da Code Connect'
                width={70}
                height={70}
            />
        </aside>
    )
}
