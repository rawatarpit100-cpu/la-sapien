import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'La Sapien — Wear Your Own Story',description:'Customised T-shirts, bold graphics, and personal expression. Explore La Sapien’s latest drops and connect with us for your next custom tee.',icons:{icon:'/la-sapien-logo.jpg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
