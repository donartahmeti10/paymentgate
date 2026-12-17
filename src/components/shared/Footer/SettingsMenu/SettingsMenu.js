import React from 'react'
import ThemeSwitcher from '../ThemeSwitcher'
import './settingsMenu.scss'

const SettingsMenu = () => {
    return (
        <div className='settings-menu'>
            <ThemeSwitcher />
        </div>
    )
}

export default SettingsMenu