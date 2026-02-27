import {useReducer, useMemo, useRef, useEffect} from 'react';
import {readFile, writeFile, LibraryDirectoryPath, DocumentDirectoryPath} from '@dr.pogodin/react-native-fs';
import {Alias, Status} from '../types';
import {parseAliases, applySection} from '../utils/aliasParser';

type State = {
  aliases: Alias[];
  loading: boolean;
  status: Status | null;
};

type Action =
  | {type: 'LOADED'; aliases: Alias[]}
  | {type: 'SET_ALIASES'; aliases: Alias[]}
  | {type: 'SET_STATUS'; status: Status | null};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'LOADED':
      return {...state, loading: false, aliases: action.aliases};
    case 'SET_ALIASES':
      return {...state, aliases: action.aliases};
    case 'SET_STATUS':
      return {...state, status: action.status};
  }
}

function getShellFilePath(): string {
  const base =
    LibraryDirectoryPath?.replace(/\/Library\/?$/, '') ??
    DocumentDirectoryPath?.replace(/\/Documents\/?$/, '');
  if (!base) {
    throw new Error(
      `Cannot resolve home dir. Library=${LibraryDirectoryPath}, Documents=${DocumentDirectoryPath}`,
    );
  }
  return `${base}/.zshrc`;
}

export function useAliases() {
  const shellFile = useMemo(() => getShellFilePath(), []);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [{aliases, loading, status}, dispatch] = useReducer(reducer, {
    aliases: [],
    loading: true,
    status: null,
  });

  useEffect(() => {
    readFile(shellFile, 'utf8')
      .catch(() => '')
      .then(content => dispatch({type: 'LOADED', aliases: parseAliases(content)}));
  }, [shellFile]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showStatus = (text: string, ok = true) => {
    dispatch({type: 'SET_STATUS', status: {text, ok}});
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(
      () => dispatch({type: 'SET_STATUS', status: null}),
      3000,
    );
  };

  const persist = async (updated: Alias[]) => {
    try {
      const current = await readFile(shellFile, 'utf8').catch(() => '');
      await writeFile(shellFile, applySection(current, updated), 'utf8');
      showStatus('Saved — run `source ~/.zshrc` to apply');
    } catch (e) {
      showStatus(`Error writing to ~/.zshrc: ${String(e)}`, false);
    }
  };

  const addAlias = (name: string, command: string): boolean => {
    if (aliases.some(a => a.name === name)) {
      showStatus(`Alias "${name}" already exists`, false);
      return false;
    }
    const updated = [...aliases, {id: Date.now().toString(), name, command}];
    dispatch({type: 'SET_ALIASES', aliases: updated});
    persist(updated);
    return true;
  };

  const editAlias = (id: string, name: string, command: string) => {
    const updated = aliases.map(a =>
      a.id === id ? {...a, name, command} : a,
    );
    dispatch({type: 'SET_ALIASES', aliases: updated});
    persist(updated);
  };

  const deleteAlias = (id: string) => {
    const updated = aliases.filter(a => a.id !== id);
    dispatch({type: 'SET_ALIASES', aliases: updated});
    persist(updated);
  };

  return {aliases, shellFile, loading, status, addAlias, editAlias, deleteAlias};
}
