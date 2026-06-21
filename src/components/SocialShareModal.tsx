import React, { useState } from "react";
import { Share2, Twitter, MessageCircle, Facebook, Copy, Check, Sparkles, X } from "lucide-react";
import { Order, CustomJerseyConfig } from "../types";

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  order?: Order | null;
  customJersey?: CustomJerseyConfig | null;
}

export default function SocialShareModal({ isOpen, onClose, order, customJersey }: SocialShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Prefill the share details
  let shareTitle = "Custom Beest Sports Armor";
  let shareText = "Just designed my official high-performance Kenyan league matches kit on Beest Athletic! Custom sponsor tags and squad printing look insane.";
  let hashtagList = "#BeestAthletic #KenyanLeague #Sportswear";

  if (customJersey) {
    shareText = `Check out my customized team jersey designed live on Beest Athletic! Squad Number: ${customJersey.playerNumber}, printed name: "${customJersey.playerName}". Built with ThermoFlow stitch.`;
    hashtagList = `#BeestAthletic #CustomKits #${customJersey.teamId === 'gor-mahia' ? 'Kogalo' : (customJersey.teamId === 'afc-leopards' ? 'Ingwe' : 'Shujaa')}`;
  } else if (order) {
    const customItem = order.items.find(i => i.customization);
    if (customItem && customItem.customization) {
      shareText = `My customized Beest Athletic jersey of ${customItem.name} (No.${customItem.customization.playerNumber} "${customItem.customization.playerName}") has entered production! Track yours with invoice ${order.id}.`;
      hashtagList = "#BeestAthletic #MadeInKenya #TrackAndTrace";
    } else {
      shareText = `Just secured official club merchandise and performance armor from Beest Athletic! Production index ${order.id}. Built to last.`;
      hashtagList = "#BeestAthletic #EldoretTraining #KenyanRugby";
    }
  }

  const fullShareURL = `https://beestathletic.ke/track-demo`;

  const copyToClipboard = () => {
    const fullText = `${shareText} ${hashtagList} Check it out at ${fullShareURL}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const uri = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${hashtagList} ${fullShareURL}`)}`;
    window.open(uri, "_blank");
  };

  const shareX = () => {
    const uri = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&hashtags=${encodeURIComponent(hashtagList.replace(/#/g, ""))}&url=${encodeURIComponent(fullShareURL)}`;
    window.open(uri, "_blank");
  };

  const shareFacebook = () => {
    const uri = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullShareURL)}`;
    window.open(uri, "_blank");
  };

  return (
    <div className="fixed inset-0 z-55 bg-black/85 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn" id="social-share-portal">
      {/* Box */}
      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl max-w-sm w-full p-6 relative overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-black border border-white/10 text-gray-400 hover:text-white transition cursor-pointer"
          id="close-social-btn"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Ambient background rays */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl" />

        <div className="text-center space-y-4 mt-2">
          {/* Logo element */}
          <div className="mx-auto h-12 w-12 bg-yellow-400 text-black flex items-center justify-center rounded-2xl font-mono font-black shadow-lg">
            <Share2 className="h-6 w-6 animate-pulse" />
          </div>

          <div>
            <h3 className="text-lg font-display font-black text-white italic uppercase tracking-tight">
              Share Your Armor
            </h3>
            <p className="text-gray-400 text-xs mt-1">
              Rally your league mates and fellow football/rugby fans. Share your custom jersey mockup vector to social group chats.
            </p>
          </div>

          {/* Render Mockup Sticker Badge */}
          <div className="bg-black border border-white/5 p-4 rounded-xl text-left space-y-3 relative overflow-hidden">
            <div className="absolute right-3 bottom-3 opacity-15">
              <Sparkles className="h-10 w-10 text-yellow-400" />
            </div>

            <div className="flex items-center space-x-1">
              <span className="h-1.5 w-1.5 bg-yellow-400 rounded-full" />
              <p className="text-[10px] font-mono uppercase text-gray-500 font-bold tracking-widest">BEEST STICKER GENERATOR</p>
            </div>

            <p className="text-xs font-sans text-gray-200 leading-relaxed italic">
              "{shareText}"
            </p>

            <span className="text-[10px] font-mono text-yellow-500 font-extrabold">{hashtagList}</span>
          </div>

          {/* Social Channels direct triggers */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            
            {/* WhatsApp */}
            <button
              onClick={shareWhatsApp}
              className="p-3 bg-black/40 border border-white/10 hover:border-yellow-400/40 rounded-xl flex flex-col items-center justify-center gap-1.5 text-gray-350 hover:text-white transition cursor-pointer"
            >
              <MessageCircle className="h-5 w-5 text-emerald-500" />
              <span className="text-[10px] font-semibold text-gray-400">WhatsApp</span>
            </button>

            {/* X */}
            <button
              onClick={shareX}
              className="p-3 bg-black/40 border border-white/10 hover:border-yellow-400/40 rounded-xl flex flex-col items-center justify-center gap-1.5 text-gray-350 hover:text-white transition cursor-pointer"
            >
              <Twitter className="h-5 w-5 text-white" />
              <span className="text-[10px] font-semibold text-gray-400">X / Twitter</span>
            </button>

            {/* Facebook */}
            <button
              onClick={shareFacebook}
              className="p-3 bg-black/40 border border-white/10 hover:border-yellow-400/40 rounded-xl flex flex-col items-center justify-center gap-1.5 text-gray-350 hover:text-white transition cursor-pointer"
            >
              <Facebook className="h-5 w-5 text-blue-500" />
              <span className="text-[10px] font-semibold text-gray-400">Facebook</span>
            </button>

          </div>

          {/* Copy Plaintext line */}
          <div className="pt-2">
            <button
              id="btn-copy-clipboard"
              onClick={copyToClipboard}
              className="w-full py-2.5 bg-black border border-white/10 hover:border-white/20 text-gray-300 flex items-center justify-center space-x-2 text-xs font-semibold rounded transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span className="text-gray-305">Sticker Copied! Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-yellow-400" />
                  <span>Copy Sticker plain text</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
