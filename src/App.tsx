/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import logo from "./assets/logo.png";
import { useState, useEffect } from 'react';
import { db, auth } from "./firebase";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import {
  collection,
  getDocs,
  setDoc,
  doc
} from "firebase/firestore";
import {
  Trophy,
  Calendar,
  Plus,
  Minus,
  ChevronRight,
  Settings,
  Shield,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

// Liste der offiziellen Teilnehmer laut Vorgabe
const INITIAL_PLAYERS = [
  'Daniel Fiedler',
  'Dominik Scheibel',
  'Eric Böhm',
  'Hans-Jürgen Potreck',
  'Jürgen Cornelius',
  'Klaus-Dieter Müller',
  'Sascha Cornelius',
  'Sascha Dilthey',
  'Steven Stahl',
  'Thorsten Wittich',
  'Tobi Kranz',
  'Michael Schürkes',
  'Klaus Pinger',
];

interface MatchdayScores {
  [playerName: string]: number;
}
interface Matchday {
  date: string; // YYYY-MM-DD
  scores: MatchdayScores;
  participants?: string[];
  source?: string;
  id?: string;
