import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase";
import api from "../../utils/axios";

import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import ChatArea from "@/components/ChatArea";


function Home() {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", { token });
      dispatch(setUserData(data));
    } catch (error) {
      console.log("client side handleLogin error: " + error);
    }
  };

  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      await handleLogin(token);
    } catch (error) {
      console.error(error);
      console.log("Code:", error.code);
      console.log("Message:", error.message);
    }
  };

  return (
    <>
      <div className="w-dvw h-dvh bg-[#0d0f14] text-white overflow-hidden">
        <SidebarProvider
          style={{
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          }}
        >
          <AppSidebar variant="inset" />
          <SidebarInset>
            <SiteHeader />
            <div className="flex flex-1 flex-col">
              <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex h-full flex-col gap-4 pt-2 px-4 md:gap-6 md:pt-4 md:px-6">

                  <ChatArea />

                </div>
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>

        {!userData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur">
            <div className="w-85 bg-[#13151c] border border-white/8 rounded-2xl p-7 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-[17px] font-semibold text-slate-100 tracking-tight">
                  Welcome to Kizuna Agent
                </h2>
                <p className="text-[13px] text-slate-500 ">
                  Please login to continue using the app.
                </p>
              </div>
              <button
                className="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl text-sm font-medium text-black/90 bg-white hover:bg-gray-200 transition-all duration-100 cursor-pointer"
                onClick={googleLogin}
              >
                <FcGoogle size={17} />
                Continue with Google
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
