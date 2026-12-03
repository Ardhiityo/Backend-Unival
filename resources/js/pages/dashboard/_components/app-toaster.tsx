
import { Toaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export default function AppToaster() {
    const { theme } = useTheme();
    console.log(theme);

    return (
        <Toaster
            position="top-right"
            theme={theme === "dark" ? "dark" : "light"}
        />
    );
}