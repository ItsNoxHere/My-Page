import Style from './Nav.module.css'

type LayoutProps = {
    children: React.ReactNode;
};

function Layout ({ children }: LayoutProps) {
    return (
        <>
<div className={Style.Page}>
<div className={Style.Navbar}>

    <nav>

        <h2 className={Style.Logo}>My Page</h2>

            <ul>

                <li>
                    <a href="#" className={Style.LinksNav}>Home</a>
                </li>

                <li>
                    <a href="#" className={Style.LinksNav}>About</a>
                </li>

                <li>
                    <a href="#" className={Style.LinksNav}>Contact</a>
                </li>

                <li>
                    <a href="#" className={Style.LinksNav}>Portfolio</a>
                </li>

            </ul>

            <div className={Style.Buttons}>
                <button className={Style.ButtonSignUp}>Sign Up</button>
                <button className={Style.ButtonLogin}>Login</button>
            </div>

    </nav>

</div>

<main>{children}</main>

    <div className={Style.Footer}>
        <footer>

            <h2 className={Style.Logo}>My Page</h2>

            <ul>

                <li>
                    <a href="#" className={Style.LinksFooter}>Talk with us</a>
                </li>

                <li>
                    <a href="#" className={Style.LinksFooter}>Privacy Policy</a>
                </li>

                <li>
                    <a href="#" className={Style.LinksFooter}>Terms of Service</a>
                </li>

            </ul>

            <p>&copy; 2023 My Page. All rights reserved.</p>

        </footer>
    </div>
</div>
        </>
    )
}

export default Layout;
