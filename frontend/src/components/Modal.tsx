import { X } from 'lucide-react';

interface ModalProps {
    children: React.ReactNode;
    title: string;
    onClose: () => void;
}

export const Modal = ({ children, title, onClose }: ModalProps) => (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-6">
        <div className="bg-white rounded-[3rem] p-10 w-full max-w-md relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button onClick={onClose} className="absolute top-8 right-8 text-slate-300 hover:text-slate-900">
                <X size={24} />
            </button>
            <h2 className="text-2xl font-black mb-8 uppercase italic tracking-tighter">{title}</h2>
            {children}
        </div>
    </div>
);