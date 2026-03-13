export const TelaContainer = (
    { children }: { children: React.ReactNode }
) => {
    return(
        <div className="w-full py-4 px-2 flex flex-col items-center justify-evenly gap-5">
            {children}
        </div>
    )
}