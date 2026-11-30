import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Shuffle } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import {
  DEFAULT_OUTFIT,
  OUTFIT_PALETTE,
  type CharacterClass,
  type CharacterData,
  type CharacterSex,
  type OutfitColors,
  type OutfitPart,
} from '../types/character';
import {
  CharacterOutfitCanvas,
  type SpriteDirection,
} from './CharacterOutfitCanvas';

interface CreateCharacterModalProps {
  t: Translations;
  onCancel: () => void;
  onCreate: (character: CharacterData) => void;
}

const CLASSES: CharacterClass[] = ['knight', 'paladin', 'sorcerer', 'druid'];
const PARTS: OutfitPart[] = ['hair', 'primary', 'secondary', 'detail'];

export const CreateCharacterModal: React.FC<CreateCharacterModalProps> = ({
  t,
  onCancel,
  onCreate,
}) => {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [charClass, setCharClass] = useState<CharacterClass>('knight');
  const [sex, setSex] = useState<CharacterSex>('male');

  const [walking, setWalking] = useState(false);
  const [showFloor, setShowFloor] = useState(true);
  const [direction, setDirection] = useState<SpriteDirection>(0);

  const [activePart, setActivePart] = useState<OutfitPart>('primary');
  const [outfit, setOutfit] = useState<OutfitColors>(DEFAULT_OUTFIT);
  const [copiedPalette, setCopiedPalette] = useState<OutfitColors | null>(null);
  const [justCopied, setJustCopied] = useState(false);

  const rotateLeft = () => {
    setDirection((prev) => (((prev + 3) % 4) as SpriteDirection));
  };

  const rotateRight = () => {
    setDirection((prev) => (((prev + 1) % 4) as SpriteDirection));
  };

  const handleSelectColor = (color: string) => {
    setOutfit((prev) => ({
      ...prev,
      [activePart]: color,
    }));
  };

  const handleRandomize = () => {
    const pick = () => {
      const r = Math.floor(Math.random() * OUTFIT_PALETTE.length);
      const c = Math.floor(Math.random() * OUTFIT_PALETTE[r].length);
      return OUTFIT_PALETTE[r][c];
    };
    setOutfit({
      hair: pick(),
      primary: pick(),
      secondary: pick(),
      detail: pick(),
    });
  };

  const handleCopyColors = () => {
    setCopiedPalette({ ...outfit });
    setJustCopied(true);
    setTimeout(() => setJustCopied(false), 1200);
  };

  const handlePasteColors = () => {
    if (copiedPalette) {
      setOutfit({ ...copiedPalette });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, ' ');
    const valid = /^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)*$/.test(cleaned) &&
      cleaned.length >= 3 &&
      cleaned.length <= 20;

    if (!valid) {
      setNameError(t.createCharacter.nameError);
      return;
    }

    setNameError(null);
    onCreate({
      id: `hero-${Date.now()}`,
      name: cleaned,
      charClass,
      sex,
      level: 1,
      xp: 0,
      gold: 0,
      outfitId: 'citizen',
      outfit: { ...outfit },
    });
  };

  return (
    <div className="w-full max-w-[840px] lg:max-w-[960px] mx-auto">
      <form
        onSubmit={handleSubmit}
        className="tibia-window max-h-[calc(100dvh-3.25rem)] overflow-y-auto"
        noValidate
      >
        {/* Titlebar */}
        <div className="tibia-titlebar px-4 py-1.5 [@media(max-height:480px)]:py-1 lg:py-2.5 text-center justify-center">
          <h2 className="font-display text-xs sm:text-base lg:text-lg font-bold tracking-wider text-[#F2DA91] drop-shadow-[0_1px_0_#1A1C20]">
            {t.createCharacter.title}
          </h2>
        </div>

        {/* 3-Column Studio Body */}
        <div className="p-2.5 sm:p-4 lg:p-6 [@media(max-height:480px)]:p-2">
          <div className="grid grid-cols-1 gap-2.5 sm:gap-3.5 lg:gap-5 min-[540px]:grid-cols-12">
            {/* Left Column: Name, Class, Sex */}
            <div className="min-[540px]:col-span-4 space-y-2 [@media(max-height:480px)]:space-y-1.5 lg:space-y-4">
              <div>
                <label
                  htmlFor="antica-char-name"
                  className="block text-[11px] lg:text-[13px] font-bold text-[#F2DA91] mb-0.5 lg:mb-1"
                >
                  {t.createCharacter.nameLabel}
                </label>
                <input
                  id="antica-char-name"
                  type="text"
                  maxLength={20}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError) setNameError(null);
                  }}
                  placeholder={t.createCharacter.namePlaceholder}
                  className="tibia-input min-h-[34px] [@media(max-height:480px)]:min-h-[30px] lg:min-h-[42px] w-full px-2.5 py-1 text-base sm:text-xs lg:text-sm"
                />
                <p className="mt-0.5 text-[9.5px] lg:text-[11px] leading-snug text-[#C4C0B7]">
                  {t.createCharacter.nameHint}
                </p>
                {nameError && (
                  <p className="mt-0.5 text-[10.5px] font-semibold text-[#FF9E9E]">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Class Selector */}
              <div>
                <p className="text-[11px] lg:text-[13px] font-bold text-[#F2DA91] mb-0.5 lg:mb-1">
                  {t.createCharacter.classLabel}
                </p>
                <div className="grid grid-cols-4 gap-1 lg:gap-1.5">
                  {CLASSES.map((cls) => {
                    const active = charClass === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setCharClass(cls)}
                        className={`min-h-[30px] lg:min-h-[36px] rounded-[4px] border px-0.5 py-0.5 text-[10px] lg:text-xs font-bold transition-colors truncate ${
                          active
                            ? 'border-[#D4AF37] bg-[#32353B] text-[#F2DA91] shadow-[inset_1px_1px_0_rgba(0,0,0,0.75)]'
                            : 'border-[#1A1C20] bg-[#585C63] text-[#DEDAD0] hover:bg-[#636870]'
                        }`}
                      >
                        {t.createCharacter.classes[cls].label}
                      </button>
                    );
                  })}
                </div>
                <div className="tibia-recessed mt-1 p-1.5 lg:p-2.5 text-[10px] lg:text-xs leading-snug text-[#D6D2C8]">
                  {t.createCharacter.classes[charClass].desc}
                </div>
              </div>

              {/* Sex Selector */}
              <div>
                <p className="text-[11px] lg:text-[13px] font-bold text-[#F2DA91] mb-0.5 lg:mb-1">
                  {t.createCharacter.sexLabel}
                </p>
                <div className="grid grid-cols-2 gap-1.5 lg:gap-2">
                  <button
                    type="button"
                    onClick={() => setSex('male')}
                    className={`min-h-[30px] lg:min-h-[38px] rounded-[4px] border px-2 py-0.5 text-[11px] lg:text-[13px] font-semibold ${
                      sex === 'male'
                        ? 'border-[#D4AF37] bg-[#32353B] text-[#F2DA91] shadow-[inset_1px_1px_0_rgba(0,0,0,0.75)]'
                        : 'border-[#1A1C20] bg-[#585C63] text-[#DEDAD0] hover:bg-[#636870]'
                    }`}
                  >
                    ♂ {t.createCharacter.male}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSex('female')}
                    className={`min-h-[30px] lg:min-h-[38px] rounded-[4px] border px-2 py-0.5 text-[11px] lg:text-[13px] font-semibold ${
                      sex === 'female'
                        ? 'border-[#D4AF37] bg-[#32353B] text-[#F2DA91] shadow-[inset_1px_1px_0_rgba(0,0,0,0.75)]'
                        : 'border-[#1A1C20] bg-[#585C63] text-[#DEDAD0] hover:bg-[#636870]'
                    }`}
                  >
                    ♀ {t.createCharacter.female}
                  </button>
                </div>
              </div>

              <p className="hidden lg:block text-[11px] leading-relaxed text-[#BEB9AF]">
                {t.createCharacter.outfitNote}
              </p>
            </div>

            {/* Center Column: Live Pixel Outfit Preview */}
            <div className="min-[540px]:col-span-3 flex flex-col justify-between tibia-panel p-2 lg:p-4">
              <div className="text-center text-[11px] lg:text-[13px] font-bold text-[#F2DA91] mb-1">
                {t.createCharacter.previewTitle}
              </div>

              <div className="space-y-1 lg:space-y-2 mb-1.5">
                <label className="tibia-btn flex min-h-[28px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 px-2 py-0.5 text-[10px] lg:text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={walking}
                    onChange={(e) => setWalking(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#D4AF37]"
                  />
                  <span className="truncate">{t.createCharacter.walkToggle}</span>
                </label>

                <label className="tibia-btn flex min-h-[28px] lg:min-h-[36px] cursor-pointer items-center gap-1.5 px-2 py-0.5 text-[10px] lg:text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={showFloor}
                    onChange={(e) => setShowFloor(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#D4AF37]"
                  />
                  <span className="truncate">{t.createCharacter.floorToggle}</span>
                </label>
              </div>

              {/* Preview Box */}
              <div className="relative mx-auto w-full max-w-[126px] [@media(max-height:480px)]:max-w-[92px] sm:max-w-[148px] lg:max-w-[196px] aspect-square overflow-hidden rounded border border-[#1A1C20] bg-[#2D3036]">
                <CharacterOutfitCanvas
                  charClass={charClass}
                  sex={sex}
                  outfit={outfit}
                  direction={direction}
                  walking={walking}
                  showFloor={showFloor}
                  floorStyle="grid"
                  className="h-full w-full"
                />

                <button
                  type="button"
                  onClick={rotateLeft}
                  aria-label="Girar esquerda"
                  className="tibia-btn absolute bottom-1 left-1 flex h-6 w-6 lg:h-8 lg:w-8 items-center justify-center"
                >
                  <ArrowLeft className="h-3 w-3 lg:h-4 lg:w-4" />
                </button>
                <button
                  type="button"
                  onClick={rotateRight}
                  aria-label="Girar direita"
                  className="tibia-btn absolute bottom-1 right-1 flex h-6 w-6 lg:h-8 lg:w-8 items-center justify-center"
                >
                  <ArrowRight className="h-3 w-3 lg:h-4 lg:w-4" />
                </button>
              </div>

              <p className="mt-1 text-center text-[10px] lg:text-[11px] font-semibold text-[#D6D2C8]">
                {t.createCharacter.starterOutfitLabel}
              </p>
            </div>

            {/* Right Column: Appearance Color Grid */}
            <div className="min-[540px]:col-span-5 tibia-panel p-2 lg:p-4 flex flex-col justify-between">
              <div>
                <div className="text-center text-[11px] lg:text-[13px] font-bold text-[#F2DA91] mb-1.5">
                  {t.createCharacter.appearanceTitle}
                </div>

                {/* Part Tabs: Hair / Skin / Primary / Detail */}
                <div className="grid grid-cols-4 gap-1 lg:gap-1.5 mb-2">
                  {PARTS.map((part) => {
                    const active = activePart === part;
                    return (
                      <button
                        key={part}
                        type="button"
                        onClick={() => setActivePart(part)}
                        className={`min-h-[28px] lg:min-h-[36px] flex items-center justify-center gap-1 rounded-[4px] border px-1 py-0.5 text-[10px] lg:text-xs font-semibold ${
                          active
                            ? 'border-[#D4AF37] bg-[#32353B] text-[#F2DA91] shadow-[inset_1px_1px_0_rgba(0,0,0,0.75)]'
                            : 'border-[#1A1C20] bg-[#585C63] text-[#DEDAD0] hover:bg-[#636870]'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-xs border border-black shrink-0"
                          style={{ backgroundColor: outfit[part] }}
                        />
                        <span className="truncate">
                          {part === 'hair' ? 'Head' : t.createCharacter.parts[part]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 19x7 Palette + Utility Buttons */}
                <div className="flex items-start gap-1.5 lg:gap-2.5">
                  <div className="tibia-recessed flex-1 p-1 lg:p-1.5">
                    <div className="grid grid-cols-[repeat(19,minmax(0,1fr))] gap-[1.5px]">
                      {OUTFIT_PALETTE.flatMap((row, rIdx) =>
                        row.map((color, cIdx) => {
                          const isSelected = outfit[activePart] === color;
                          return (
                            <button
                              key={`${rIdx}-${cIdx}`}
                              type="button"
                              onClick={() => handleSelectColor(color)}
                              aria-label={`Cor ${rIdx + 1}-${cIdx + 1}`}
                              className={`aspect-square w-full transition-transform ${
                                isSelected
                                  ? 'relative z-10 ring-2 ring-white scale-110'
                                  : 'hover:scale-110'
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          );
                        })
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 w-[72px] lg:w-[92px] shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyColors}
                      className="tibia-btn min-h-[30px] lg:min-h-[36px] px-1 py-0.5 text-[9.5px] lg:text-[11px] font-semibold leading-tight"
                    >
                      {justCopied ? (
                        <span className="inline-flex items-center gap-1 text-[#8FE08F]">
                          <Check className="h-3 w-3" />
                          {t.createCharacter.copiedColors}
                        </span>
                      ) : (
                        t.createCharacter.copyColors
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={!copiedPalette}
                      onClick={handlePasteColors}
                      className="tibia-btn min-h-[28px] lg:min-h-[36px] px-1 py-0.5 text-[9.5px] lg:text-[11px] font-semibold disabled:opacity-45"
                    >
                      {t.createCharacter.pasteColors}
                    </button>
                    <button
                      type="button"
                      onClick={handleRandomize}
                      className="tibia-btn inline-flex min-h-[28px] lg:min-h-[36px] items-center justify-center gap-1 px-1 py-0.5 text-[9.5px] lg:text-[11px] font-semibold text-[#F2DA91]"
                    >
                      <Shuffle className="h-3 w-3 lg:h-3.5 lg:w-3.5" />
                      {t.createCharacter.randomColors}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Back + Create Character */}
          <div className="mt-2.5 [@media(max-height:480px)]:mt-2 lg:mt-5 flex items-center justify-between gap-3 border-t border-[#1A1C20] pt-2.5 [@media(max-height:480px)]:pt-2 lg:pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
            <button
              type="button"
              onClick={onCancel}
              className="tibia-btn min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] px-4 lg:px-7 py-1 text-xs sm:text-sm font-semibold"
            >
              {t.createCharacter.backBtn}
            </button>

            <button
              type="submit"
              className="tibia-btn-primary font-display min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] px-5 lg:px-8 py-1 text-xs sm:text-sm font-bold tracking-wider"
            >
              {t.createCharacter.createBtn}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
