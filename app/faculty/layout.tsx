import NavBarFac from "@/components/NavBarFac";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <NavBarFac />
            <h1 className="text-2xl text-center text-red-900">
                FACULTY
            </h1>
            {children}
        </div>
    )
}