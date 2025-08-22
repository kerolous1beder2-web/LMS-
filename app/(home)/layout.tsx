import { Hero } from '@/public/ui/home-ui/Hero';

import { Features } from '@/public/ui/home-ui/Features';



export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <main> 
        
              <Hero /> 
            
            <Features />
        {children} 
        </main>
    )
}
