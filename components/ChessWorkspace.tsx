"use client";

import { useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";
import { ArrowRight, Check, Clipboard, RotateCcw, Share2, Sparkles, Upload, WandSparkles } from "lucide-react";

type Mode = "discover" | "create" | "solve";
type Props = { mode: Mode; lang: "en" | "fa" };

const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const GLYPHS: Record<string, string> = {
  wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
  bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟",
};

export default function ChessWorkspace({ mode, lang }: Props) {
  const fa = lang === "fa";
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<Square | null>(null);
  const [fenInput, setFenInput] = useState(START_FEN);
  const [pgnInput, setPgnInput] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [boardFlipped, setBoardFlipped] = useState(false);

  const legalTargets = useMemo(() => {
    if (!selected) return new Set<string>();
    return new Set(game.moves({ square: selected, verbose: true }).map((move) => move.to));
  }, [game, selected]);

  const labels = {
    title: mode === "discover" ? (fa ? "معمای منتخب" : "Featured puzzle") : mode === "create" ? (fa ? "صفحه‌ساز معما" : "Puzzle editor") : (fa ? "تحلیل موقعیت" : "Position analysis"),
    subtitle: mode === "discover" ? (fa ? "یک موقعیت را بررسی کن و بهترین حرکت را پیدا کن." : "Explore the position and find the strongest move.") : mode === "create" ? (fa ? "مهره‌ها را جابه‌جا کن یا FEN وارد کن." : "Move pieces or load a position using FEN.") : (fa ? "یک FEN یا PGN وارد کن تا موقعیت روی صفحه بارگذاری شود." : "Paste a FEN or PGN to load it onto the board."),
    reset: fa ? "شروع دوباره" : "Reset board",
    fen: fa ? "رشته FEN" : "FEN position",
    pgn: fa ? "بازی PGN" : "PGN game",
    load: fa ? "بارگذاری" : "Load position",
    copy: fa ? "کپی FEN" : "Copy FEN",
    copied: fa ? "کپی شد" : "Copied",
    turn: fa ? "نوبت حرکت" : "TO MOVE",
    white: fa ? "سفید" : "White",
    black: fa ? "سیاه" : "Black",
    status: fa ? "وضعیت صفحه" : "POSITION STATUS",
    checkmate: fa ? "کیش و مات" : "Checkmate",
    check: fa ? "کیش" : "Check",
    draw: fa ? "مساوی" : "Draw",
    ready: fa ? "موقعیت قانونی و آماده است" : "Position is valid and ready",
    invalidFen: fa ? "FEN معتبر نیست؛ لطفاً دوباره بررسی کن." : "Invalid FEN. Check the position and try again.",
    invalidPgn: fa ? "PGN قابل بارگذاری نیست." : "Could not load this PGN.",
    moved: fa ? "حرکت ثبت شد." : "Move played.",
    select: fa ? "مهره‌ای از رنگ نوبت را انتخاب کن." : "Select a piece belonging to the side to move.",
    hint: fa ? "برای حرکت، مهره را انتخاب و خانه مقصد را لمس کن." : "Select a piece, then tap a highlighted destination.",
    analysis: fa ? "تحلیل موتور شطرنج در مرحله بعد متصل می‌شود." : "Stockfish engine analysis is the next integration step.",
  };

  const updateGame = (next: Chess) => {
    setGame(next);
    setFenInput(next.fen());
    setSelected(null);
  };

  const onSquareClick = (square: Square) => {
    const piece = game.get(square);
    if (selected && legalTargets.has(square)) {
      const next = new Chess(game.fen());
      try {
        next.move({ from: selected, to: square, promotion: "q" });
        updateGame(next);
        setMessage(labels.moved);
      } catch {
        setMessage(labels.select);
      }
      return;
    }
    if (piece && piece.color === game.turn()) {
      setSelected(square);
      setMessage(labels.hint);
    } else {
      setSelected(null);
    }
  };

  const loadFen = () => {
    try {
      const next = new Chess();
      next.load(fenInput.trim());
      updateGame(next);
      setMessage(labels.ready);
    } catch {
      setMessage(labels.invalidFen);
    }
  };

  const loadPgn = () => {
    try {
      const next = new Chess();
      next.loadPgn(pgnInput.trim());
      updateGame(next);
      setMessage(labels.ready);
    } catch {
      setMessage(labels.invalidPgn);
    }
  };

  const reset = () => {
    const next = new Chess();
    updateGame(next);
    setPgnInput("");
    setMessage(labels.ready);
  };

  const copyFen = async () => {
    try {
      await navigator.clipboard.writeText(game.fen());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setMessage(game.fen());
    }
  };

  const boardRows = boardFlipped
    ? [...game.board()].reverse().map((row) => [...row].reverse())
    : game.board();

  const status = game.isCheckmate() ? labels.checkmate : game.isDraw() ? labels.draw : game.isCheck() ? labels.check : labels.ready;
  const turn = game.turn() === "w" ? labels.white : labels.black;

  return (
    <section className="chess-workspace" id="chess-workspace">
      <div className="workspace-heading">
        <div>
          <span className="eyebrow"><Sparkles size={12} /> NEXORA LAB</span>
          <h2>{labels.title}</h2>
          <p>{labels.subtitle}</p>
        </div>
        <div className="workspace-actions">
          <button className="tool-button" onClick={() => setBoardFlipped(!boardFlipped)}>{fa ? "چرخش صفحه" : "Flip board"}</button>
          <button className="tool-button" onClick={reset}><RotateCcw size={14}/>{labels.reset}</button>
        </div>
      </div>

      <div className="workspace-layout">
        <div className="board-column">
          <div className="board-frame">
            <div className="chess-board" role="group" aria-label="Interactive chessboard">
              {boardRows.flatMap((row, rowIndex) => row.map((piece, colIndex) => {
                const file = boardFlipped ? 7 - colIndex : colIndex;
                const rank = boardFlipped ? rowIndex + 1 : 8 - rowIndex;
                const square = `${"abcdefgh"[file]}${rank}` as Square;
                const light = (file + rank) % 2 === 0;
                const isSelected = selected === square;
                const target = legalTargets.has(square);
                return (
                  <button key={square} className={`board-square ${light ? "square-light" : "square-dark"} ${isSelected ? "square-selected" : ""} ${target ? "square-target" : ""}`} onClick={() => onSquareClick(square)} aria-label={square}>
                    {piece && <span className={`piece ${piece.color === "w" ? "piece-white" : "piece-black"}`}>{GLYPHS[piece.color + piece.type]}</span>}
                    {target && !piece && <i className="move-dot"/>}
                    {target && piece && <i className="capture-ring"/>}
                    {colIndex === 0 && <small className="rank-label">{rank}</small>}
                    {rowIndex === 7 && <small className="file-label">{"abcdefgh"[file]}</small>}
                  </button>
                );
              }))}
            </div>
          </div>
          <div className="board-caption"><span><i className="live-dot"/>{labels.status}: <strong>{status}</strong></span><span>{labels.turn}: <strong>{turn}</strong></span></div>
        </div>

        <aside className="workspace-panel">
          <div className="panel-tabs"><span className="panel-tab active">{mode === "solve" ? "INPUT" : mode === "create" ? "EDITOR" : "PUZZLE"}</span><span className="panel-tab">POSITION</span></div>
          {mode === "solve" ? (
            <>
              <label className="field-label">{labels.fen}</label>
              <textarea className="code-input" value={fenInput} onChange={(e) => setFenInput(e.target.value)} rows={3} spellCheck={false}/>
              <button className="panel-primary" onClick={loadFen}><Upload size={15}/>{labels.load}</button>
              <div className="field-divider"><span>{fa ? "یا" : "OR"}</span></div>
              <label className="field-label">{labels.pgn}</label>
              <textarea className="code-input pgn-input" value={pgnInput} onChange={(e) => setPgnInput(e.target.value)} rows={5} placeholder={'[Event "Casual Game"]\n1. e4 e5 2. Nf3 Nc6'} spellCheck={false}/>
              <button className="panel-secondary" onClick={loadPgn}><Upload size={14}/>{labels.load}</button>
            </>
          ) : mode === "create" ? (
            <>
              <div className="editor-tip"><WandSparkles size={16}/><span>{fa ? "با انتخاب مهره و خانه مقصد، موقعیت دلخواهت را بساز." : "Build your position by selecting a piece and destination square."}</span></div>
              <label className="field-label">{labels.fen}</label>
              <textarea className="code-input" value={fenInput} onChange={(e) => setFenInput(e.target.value)} rows={4} spellCheck={false}/>
              <button className="panel-primary" onClick={loadFen}><Check size={15}/>{labels.load}</button>
              <button className="panel-secondary" onClick={copyFen}><Clipboard size={14}/>{copied ? labels.copied : labels.copy}</button>
            </>
          ) : (
            <>
              <div className="puzzle-number"><span>DAILY CHALLENGE</span><strong>#024</strong></div>
              <div className="puzzle-prompt"><span className="prompt-icon"><WandSparkles size={18}/></span><div><strong>{fa ? "بهترین حرکت را پیدا کن" : "Find the best move"}</strong><small>{fa ? "سفید حرکت می‌کند و برتری دارد." : "White to move and gain an advantage."}</small></div></div>
              <div className="puzzle-meta"><span>{fa ? "سطح" : "LEVEL"}<strong>{fa ? "متوسط" : "Intermediate"}</strong></span><span>{fa ? "پاداش" : "REWARD"}<strong className="reward-text">+15 ◈</strong></span></div>
              <button className="panel-primary" onClick={() => setMessage(labels.analysis)}><Sparkles size={15}/>{fa ? "بررسی حرکت من" : "Check my move"}</button>
              <button className="panel-secondary" onClick={copyFen}><Clipboard size={14}/>{copied ? labels.copied : labels.copy}</button>
            </>
          )}
          <div className="engine-note"><span className="engine-status-dot"/><p>{labels.analysis}</p></div>
          {message && <div className="workspace-message" role="status">{message}</div>}
          <div className="current-fen"><span>FEN</span><code>{game.fen()}</code></div>
        </aside>
      </div>
    </section>
  );
}
