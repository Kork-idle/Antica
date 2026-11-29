import React, { useState } from 'react';
import { Lock, Plus, Play, LogOut, Trash2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CharacterData } from '../types/character';
import { CharacterOutfitCanvas } from './CharacterOutfitCanvas';

interface CharacterSelectPanelProps {
  t: Translations;
  accountLabel: string;
  isTestMode: boolean;
  characters: CharacterData[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onOpenCreate: () => void;
  onDelete: (id: string) => void;
  onPlay: (character: CharacterData) => void;
  onSignOut: () => void;
}

export const CharacterSelectPanel: React.FC<CharacterSelectPanelProps> = ({
  t,
  accountLabel,
  isTestMode,
  characters,
  selectedId,
  onSelect,
  onOpenCreate,
  onDelete,
  onPlay,
  onSignOut,
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const MAX_FREE_SLOTS = 2;
  const activeChar = characters.find((c) => c.id === selectedId) ?? characters[0] ?? null;

  const handleDeleteClick = () => {
    if (!activeChar) return;
    if (confirmDeleteId === activeChar.id) {
      onDelete(activeChar.id);
      setConfirmDeleteId(null);
    } else {
      setConfirmDeleteId(activeChar.id);
    }
  };

  const handlePlay = () => {
    if (!activeChar) return;
    onPlay(activeChar);
  };

  return (
    <div className="w-full max-w-[660px] lg:max-w-[780px] mx-auto">
      <div className="tibia-window max-h-[calc(100dvh-3.25rem)] overflow-y-auto">
        {/* Titlebar matching classic Tibia + slot counter */}
        <div className="tibia-titlebar flex items-center justify-between px-3 sm:px-5 py-1.5 [@media(max-height:480px)]:py-1 lg:py-2.5">
          <div className="w-24 sm:w-32 hidden sm:block text-xs text-[#B8B5AC] truncate">
            {accountLabel}
          </div>
          <h2 className="font-display text-xs sm:text-base lg:text-lg font-bold tracking-wider text-[#F2DA91] drop-shadow-[0_1px_0_#1A1C20]">
            {t.characters.title}
          </h2>
          <span className="font-mono tabular-nums text-[11px] sm:text-xs font-semibold text-[#D6D2C8] w-24 sm:w-32 text-right">
            {characters.length}/{MAX_FREE_SLOTS} {t.characters.slotsLabel}
          </span>
        </div>

        <div className="p-3 sm:p-4 lg:p-6 [@media(max-height:480px)]:p-2">
          {isTestMode && (
            <div className="tibia-recessed mb-2.5 [@media(max-height:480px)]:mb-1.5 px-2.5 py-1 text-[11px] sm:text-xs text-[#E6D18B]">
              {t.characters.testModeNotice}
            </div>
          )}

          {/* 3 Character Slots */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
            {[0, 1].map((slotIdx) => {
              const char = characters[slotIdx];

              if (char) {
                const isSelected = activeChar?.id === char.id;
                const sexSymbol = char.sex === 'female' ? '♀' : '♂';
                const classLabel = t.createCharacter.classes[char.charClass].label;

                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => {
                      onSelect(char.id);
                      setConfirmDeleteId(null);
                    }}
                    className={`group flex flex-col items-center rounded-lg border p-2 sm:p-3 lg:p-4 [@media(max-height:480px)]:p-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#F2DA91] ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#3E4249] shadow-[inset_0_0_0_1px_rgba(242,218,145,0.45)]'
                        : 'border-[#1A1C20] bg-[#383B41] hover:bg-[#41454D]'
                    }`}
                  >
                    <div className="w-full aspect-square max-w-[92px] [@media(max-height:480px)]:max-w-[66px] sm:max-w-[116px] lg:max-w-[152px] overflow-hidden rounded border border-[#1A1C20] bg-[#24262B]">
                      <CharacterOutfitCanvas
                        charClass={char.charClass}
                        sex={char.sex}
                        outfit={char.outfit}
                        floorStyle="pedestal"
                        className="h-full w-full"
                      />
                    </div>

                    <p className="mt-1.5 [@media(max-height:480px)]:mt-1 lg:mt-2.5 w-full truncate text-xs sm:text-sm lg:text-[15px] font-bold text-[#F2DA91]">
                      {char.name}
                    </p>
                    <p className="mt-0.5 text-[10px] sm:text-xs text-[#D6D2C8]">
                      {classLabel} {sexSymbol}
                    </p>
                    <span className="mt-1.5 [@media(max-height:480px)]:mt-1 lg:mt-2 inline-block rounded border border-[#8E7234] bg-[#2B2518] px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold tabular-nums text-[#F2DA91]">
                      {t.characters.levelLabel} {char.level}
                    </span>
                  </button>
                );
              }

              // Empty Free Slot -> Create Character
              return (
                <button
                  key={`free-${slotIdx}`}
                  type="button"
                  onClick={onOpenCreate}
                  className="group flex flex-col items-center justify-center rounded-lg border border-[#1A1C20] bg-[#3E4248] p-2 sm:p-3 lg:p-4 [@media(max-height:480px)]:p-1.5 text-center transition-colors hover:border-[#D4AF37]/70 hover:bg-[#494E56] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                >
                  <div className="relative flex w-full aspect-square max-w-[92px] [@media(max-height:480px)]:max-w-[66px] sm:max-w-[116px] lg:max-w-[152px] items-center justify-center rounded border border-[#1A1C20] bg-[#2C2F35]">
                    {/* Stone block motif like reference */}
                    <div className="h-10 w-16 [@media(max-height:480px)]:h-8 [@media(max-height:480px)]:w-12 lg:h-14 lg:w-24 rounded-xs border border-[#1A1C20] bg-[#8C9096] shadow-[inset_1px_1px_0_rgba(255,255,255,0.35),inset_-1px_-1px_0_rgba(0,0,0,0.4)]" />
                    <Plus className="absolute h-7 w-7 [@media(max-height:480px)]:h-6 [@media(max-height:480px)]:w-6 lg:h-10 lg:w-10 text-[#67D65B] drop-shadow-[0_2px_0_#1A1C20] transition-transform group-hover:scale-110" />
                  </div>
                  <p className="mt-1.5 [@media(max-height:480px)]:mt-1 lg:mt-2.5 text-xs sm:text-sm lg:text-[15px] font-bold text-[#EAE6DF]">
                    {t.characters.createSlotTitle}
                  </p>
                  <p className="mt-0.5 text-[10px] sm:text-xs text-[#B8B5AC]">
                    {t.characters.freeSlotSubtitle}
                  </p>
                </button>
              );
            })}

            {/* Slot 3: Locked Store Slot */}
            <div
              aria-disabled="true"
              className="flex flex-col items-center justify-center rounded-lg border border-[#1A1C20] bg-[#36393F]/85 p-2 sm:p-3 lg:p-4 [@media(max-height:480px)]:p-1.5 text-center opacity-85"
            >
              <div className="relative flex w-full aspect-square max-w-[92px] [@media(max-height:480px)]:max-w-[66px] sm:max-w-[116px] lg:max-w-[152px] items-center justify-center rounded border border-[#1A1C20] bg-[#22252A]">
                <div className="h-10 w-16 [@media(max-height:480px)]:h-8 [@media(max-height:480px)]:w-12 lg:h-14 lg:w-24 rounded-xs border border-black bg-[#17191D]" />
                <Lock className="absolute h-6 w-6 lg:h-8 lg:w-8 text-[#E2BD59] drop-shadow-[0_2px_0_#000]" />
              </div>
              <p className="mt-1.5 [@media(max-height:480px)]:mt-1 lg:mt-2.5 text-xs sm:text-sm lg:text-[15px] font-bold text-[#CFCBC2]">
                {t.characters.lockedSlotTitle}
              </p>
              <p className="mt-0.5 text-[10px] sm:text-xs font-medium text-[#E2BD59]">
                {t.characters.lockedSlotSubtitle}
              </p>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-3 [@media(max-height:480px)]:mt-2 lg:mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1C20] pt-2.5 [@media(max-height:480px)]:pt-2 lg:pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <button
              type="button"
              onClick={onSignOut}
              className="tibia-btn inline-flex min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] items-center gap-1.5 px-3 lg:px-4 py-1 text-xs sm:text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
            >
              <LogOut className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              {t.characters.signOut}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!activeChar}
                onClick={handleDeleteClick}
                className="inline-flex min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[#1A1C20] bg-[#7A2A2A] px-3 lg:px-4 py-1 text-xs sm:text-sm font-semibold text-[#FFE0E0] shadow-[inset_1px_1px_0_rgba(255,255,255,0.2),inset_-1px_-1px_0_rgba(0,0,0,0.72)] transition-colors hover:bg-[#8E3232] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Trash2 className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                <span>
                  {confirmDeleteId && confirmDeleteId === activeChar?.id
                    ? t.characters.confirmDelete
                    : t.characters.deleteBtn}
                </span>
              </button>

              <button
                type="button"
                disabled={!activeChar}
                onClick={handlePlay}
                className="tibia-btn-primary font-display inline-flex min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] items-center gap-2 px-5 lg:px-8 py-1 text-xs sm:text-sm font-bold tracking-wider disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Play className="h-3.5 w-3.5 lg:h-4 lg:w-4 fill-current" />
                {t.characters.playBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
