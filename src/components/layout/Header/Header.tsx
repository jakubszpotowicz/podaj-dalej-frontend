
import React from 'react'
import { Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'

import styles from './Header.module.css'

export type HeaderRoute =
    | 'home'
    | 'favorites'
    | 'chat'
    | 'profile'
    | 'notifications'
    | 'new-item'

interface HeaderProps {
    activeRoute?: HeaderRoute
    unreadChatCount?: number
    unreadNotificationsCount?: number
    onLogoClick?: () => void
    onFavoritesClick?: () => void
    onChatClick?: () => void
    onProfileClick?: () => void
    onNotificationsClick?: () => void
    onAddClick?: () => void
    isLoggedIn?: boolean
    isLoading?: boolean
    onLoginClick?: () => void
    onLogout?: () => void
}

const formatBadge = (count?: number) => {
    if (!count || count <= 0) return null
    return count > 99 ? '99+' : String(count)
}

interface BrandLogoProps {
    onClick?: () => void
}

function BrandLogo({ onClick }: BrandLogoProps) {
    return (
        <Link
            to="/"
            className={styles.brandLogo}
            aria-label="Podaj Dalej – strona główna"
            onClick={(event) => {
                if (!onClick) return

                event.preventDefault()
                onClick()
            }}
        >
            <span className={styles.brandLogoFirst}>podaj</span>
            <span className={styles.brandLogoSecond}>dalej</span>
        </Link>
    )
}

export const Header: React.FC<HeaderProps> = ({
                                                  activeRoute,
                                                  unreadChatCount = 0,
                                                  unreadNotificationsCount = 0,
                                                  onLogoClick,
                                                  onFavoritesClick,
                                                  onChatClick,
                                                  onProfileClick,
                                                  onNotificationsClick,
                                                  onAddClick,
                                                  isLoggedIn = false,
                                                  isLoading = false,
                                                  onLoginClick,
                                                  onLogout,
                                              }) => {
    const chatBadge = formatBadge(unreadChatCount)
    const notificationsBadge = formatBadge(unreadNotificationsCount)

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <BrandLogo onClick={onLogoClick} />

                <nav
                    className={styles.nav}
                    aria-label="Nawigacja główna"
                >
                    {/* ULUBIONE */}
                    <button
                        type="button"
                        className={`${styles.navItem} ${
                            activeRoute === 'favorites'
                                ? styles.navItemActive
                                : ''
                        }`}
                        aria-current={
                            activeRoute === 'favorites' ? 'page' : undefined
                        }
                        aria-label="Ulubione"
                        onClick={onFavoritesClick}
                    >
                        <span className={styles.iconWrap}>
                            <svg
                                width="26"
                                height="24"
                                viewBox="0 0 26 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M1 8.13191C1.00002 6.69316 1.40511 5.28825 2.16176 4.10276C2.9184 2.91726 3.99101 2.00694 5.23792 1.49202C6.48482 0.977107 7.84737 0.881825 9.14559 1.21876C10.4438 1.55569 11.6166 2.30899 12.5092 3.37916C12.572 3.45158 12.648 3.50932 12.7325 3.54879C12.8169 3.58826 12.9079 3.60863 13 3.60863C13.092 3.60863 13.183 3.58826 13.2675 3.54879C13.3519 3.50932 13.4279 3.45158 13.4908 3.37916C14.3805 2.30203 15.5536 1.5424 16.8539 1.20138C18.1542 0.860351 19.5201 0.954102 20.7698 1.47015C22.0194 1.9862 23.0936 2.90007 23.8493 4.09013C24.6049 5.28019 25.0063 6.69 24.9999 8.13191C24.9999 11.0927 23.1999 13.3036 21.3999 15.2429L14.8096 22.1122C14.586 22.3889 14.3103 22.6111 14.0008 22.7642C13.6914 22.9173 13.3552 22.9976 13.0147 22.9999C12.6742 23.0023 12.3371 22.9265 12.0259 22.7777C11.7147 22.6288 11.4364 22.4104 11.2096 22.1367L4.59999 15.2429C2.79999 13.3036 1 11.1056 1 8.13191Z"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="currentColor"
                                />
                            </svg>
                        </span>
                        <span className={styles.label}>Ulubione</span>
                    </button>

                    {/* CZAT */}
                    <button
                        type="button"
                        className={`${styles.navItem} ${
                            activeRoute === 'chat'
                                ? styles.navItemActive
                                : ''
                        }`}
                        aria-current={
                            activeRoute === 'chat' ? 'page' : undefined
                        }
                        aria-label="Czat"
                        onClick={onChatClick}
                    >
                        <span className={styles.iconWrap}>
                            <svg
                                width="26"
                                height="26"
                                viewBox="0 0 26 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M2.19003 18.2099C2.36647 18.655 2.40576 19.1427 2.30283 19.6103L1.02483 23.5583C0.983651 23.7585 0.994297 23.9659 1.05576 24.1608C1.11722 24.3558 1.22746 24.5318 1.37603 24.6722C1.52459 24.8126 1.70656 24.9127 1.90467 24.963C2.10278 25.0134 2.31046 25.0123 2.50803 24.9599L6.60362 23.7623C7.04488 23.6747 7.50186 23.713 7.92242 23.8727C10.4849 25.0693 13.3877 25.3225 16.1186 24.5875C18.8495 23.8525 21.2331 22.1767 22.8488 19.8555C24.4646 17.5344 25.2085 14.7172 24.9496 11.901C24.6906 9.0848 23.4452 6.45055 21.4333 4.46304C19.4213 2.47553 16.7721 1.26248 13.9529 1.03791C11.1337 0.81334 8.32578 1.59169 6.02455 3.23562C3.72333 4.87956 2.07667 7.28344 1.3751 10.0231C0.673536 12.7628 0.962153 15.6623 2.19003 18.2099Z"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="currentColor"
                                />
                            </svg>

                            {chatBadge && (
                                <span
                                    className={styles.badge}
                                    aria-label={`Nieprzeczytane wiadomości: ${chatBadge}`}
                                >
                                    {chatBadge}
                                </span>
                            )}
                        </span>
                        <span className={styles.label}>Czat</span>
                    </button>

                    {/* PROFIL */}
                    <button
                        type="button"
                        className={`${styles.navItem} ${
                            activeRoute === 'profile'
                                ? styles.navItemActive
                                : ''
                        }`}
                        aria-current={
                            activeRoute === 'profile' ? 'page' : undefined
                        }
                        aria-label="Profil"
                        onClick={onProfileClick}
                    >
                        <span className={styles.iconWrap}>
                            <UserRound
                                className={styles.profileIcon}
                                size={30}
                                strokeWidth={1.8}
                                color="currentColor"
                                aria-hidden="true"
                            />
                        </span>
                        <span className={styles.label}>Profil</span>
                    </button>

                    {/* POWIADOMIENIA */}
                    <button
                        type="button"
                        className={`${styles.navItem} ${
                            activeRoute === 'notifications'
                                ? styles.navItemActive
                                : ''
                        }`}
                        aria-current={
                            activeRoute === 'notifications'
                                ? 'page'
                                : undefined
                        }
                        aria-label="Powiadomienia"
                        onClick={onNotificationsClick}
                    >
                        <span className={styles.iconWrap}>
                            <svg
                                width="26"
                                height="26"
                                viewBox="0 0 26 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    d="M1.34837 18.7681C1.17418 18.959 1.05923 19.1964 1.0175 19.4514C0.975768 19.7065 1.00905 19.9682 1.1133 20.2046C1.21756 20.4411 1.38828 20.6422 1.60471 20.7834C1.82114 20.9246 2.07395 20.9999 2.33239 21.0001H23.6662C23.9246 21.0002 24.1774 20.9252 24.394 20.7842C24.6106 20.6433 24.7815 20.4424 24.886 20.2061C24.9906 19.9698 25.0242 19.7082 24.9828 19.4531C24.9414 19.1981 24.8268 18.9605 24.6528 18.7694C22.8795 16.9414 20.9994 14.9987 20.9994 9.00004C20.9994 6.8783 20.1566 4.84346 18.6562 3.34316C17.1559 1.84286 15.121 1 12.9993 1C10.8775 1 8.84263 1.84286 7.3423 3.34316C5.84198 4.84346 4.99911 6.8783 4.99911 9.00004C4.99911 14.9987 3.11774 16.9414 1.34837 18.7681Z"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="currentColor"
                                />
                                <path
                                    d="M10.6906 23.6668C10.9247 24.0721 11.2613 24.4087 11.6667 24.6428C12.0721 24.8768 12.5319 25 13 25C13.4681 25 13.9279 24.8768 14.3333 24.6428C14.7387 24.4087 15.0753 24.0721 15.3094 23.6668"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    stroke="currentColor"
                                />
                            </svg>

                            {notificationsBadge && (
                                <span
                                    className={styles.badge}
                                    aria-label={`Nowe powiadomienia: ${notificationsBadge}`}
                                >
                                    {notificationsBadge}
                                </span>
                            )}
                        </span>
                        <span className={styles.label}>
                            Powiadomienia
                        </span>
                    </button>

                    {/* AKCJE AUTORYZACJI */}
                    {!isLoading && (
                        isLoggedIn ? (
                            <>
                                <button
                                    type="button"
                                    className={styles.cta}
                                    aria-current={
                                        activeRoute === 'new-item'
                                            ? 'page'
                                            : undefined
                                    }
                                    onClick={onAddClick}
                                >
                                    Dodaj przedmiot
                                </button>

                                <button
                                    type="button"
                                    className={styles.cta}
                                    onClick={onLogout}
                                >
                                    Wyloguj
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                className={styles.cta}
                                onClick={onLoginClick}
                            >
                                Zaloguj się
                            </button>
                        )
                    )}
                </nav>
            </div>
        </header>
    )
}
