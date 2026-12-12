"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { HocuspocusProvider as HocuspocusProviderType } from "@hocuspocus/provider";
import type { Spec } from "@prototyperco/compose/core";
import * as Y from "yjs";

interface ThemeParams {
  hue: number;
  chroma: number;
  lightness?: number;
  grayChroma: number;
  radius: number;
  font?: string;
}

interface SessionMeta {
  id: string;
  name: string;
  description?: string;
  revision: number;
  createdAt: string;
  updatedAt: string;
}

interface BridgeSyncState {
  spec: Spec | null;
  theme: ThemeParams | null;
  themeCSS: string;
  meta: SessionMeta | null;
  connected: boolean;
  synced: boolean;
}

interface BridgeSyncSnapshot extends BridgeSyncState {
  sessionId: string | null;
}

const EMPTY_SYNC_STATE: BridgeSyncState = {
  spec: null,
  theme: null,
  themeCSS: "",
  meta: null,
  connected: false,
  synced: false,
};

function yMapToElement(yMap: Y.Map<unknown>): {
  type: string;
  props: Record<string, unknown>;
  children?: string[];
} {
  const type = yMap.get("type") as string;
  const yProps = yMap.get("props") as Y.Map<unknown>;
  const yChildren = yMap.get("children") as Y.Array<string> | undefined;

  const props: Record<string, unknown> = {};
  if (yProps)
    yProps.forEach((v, k) => {
      props[k] = v;
    });

  const children = yChildren ? yChildren.toArray() : undefined;
  return { type, props, children: children?.length ? children : undefined };
}

function readSpec(doc: Y.Doc): Spec | null {
  const ySpec = doc.getMap("spec");
  const root = ySpec.get("root") as string | undefined;
  const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>> | undefined;

  if (!root || !yElements) return null;

  const elements: Record<string, ReturnType<typeof yMapToElement>> = {};
  yElements.forEach((yEl, key) => {
    elements[key] = yMapToElement(yEl);
  });

  return { root, elements };
}

function readTheme(doc: Y.Doc): ThemeParams | null {
  const yTheme = doc.getMap("theme");
  if (yTheme.size === 0) return null;
  return {
    hue: (yTheme.get("hue") as number) ?? 253.83,
    chroma: (yTheme.get("chroma") as number) ?? 0.195,
    lightness: (yTheme.get("lightness") as number) ?? 0.6204,
    grayChroma: (yTheme.get("grayChroma") as number) ?? 0.0015,
    radius: (yTheme.get("radius") as number) ?? 8,
    font: (yTheme.get("font") as string) ?? "geist",
  };
}

function readMeta(doc: Y.Doc): SessionMeta | null {
  const yMeta = doc.getMap("meta");
  const id = yMeta.get("id") as string | undefined;
  if (!id) return null;
  return {
    id,
    name: (yMeta.get("name") as string) ?? "Untitled",
    description: yMeta.get("description") as string | undefined,
    revision: (yMeta.get("revision") as number) ?? 0,
    createdAt: (yMeta.get("createdAt") as string) ?? "",
    updatedAt: (yMeta.get("updatedAt") as string) ?? "",
  };
}

function readThemeCSS(doc: Y.Doc): string {
  return doc.getText("themeCSS").toString();
}

interface BridgeSyncOptions {
  onRemoteThemeChange?: (theme: ThemeParams) => void;
}

export function useBridgeSync(
  sessionId: string | null,
  bridgeUrl: string,
  options?: BridgeSyncOptions,
): BridgeSyncState & { provider: HocuspocusProviderType | null; ydoc: Y.Doc } {
  const ydoc = useMemo(() => new Y.Doc(), [sessionId]);
  const [state, setState] = useState<BridgeSyncSnapshot>({
    sessionId: null,
    ...EMPTY_SYNC_STATE,
  });
  const [providerState, setProviderState] = useState<{
    sessionId: string | null;
    provider: HocuspocusProviderType | null;
  }>({
    sessionId: null,
    provider: null,
  });
  const onRemoteThemeChangeRef = useRef(options?.onRemoteThemeChange);
  onRemoteThemeChangeRef.current = options?.onRemoteThemeChange;

  useEffect(() => {
    return () => {
      ydoc.destroy();
    };
  }, [ydoc]);

  useEffect(() => {
    setState({ sessionId, ...EMPTY_SYNC_STATE });

    if (!sessionId) {
      setProviderState((current) =>
        current.sessionId === null
          ? current
          : { sessionId: null, provider: null },
      );
      return;
    }

    const wsUrl = bridgeUrl.replace(/^http/, "ws") + "/ws";
    let destroyed = false;
    let provider: HocuspocusProviderType | null = null;

    function syncAll() {
      setState({
        sessionId,
        spec: readSpec(ydoc),
        theme: readTheme(ydoc),
        themeCSS: readThemeCSS(ydoc),
        meta: readMeta(ydoc),
        connected: provider?.isConnected ?? false,
        synced: true,
      });
    }

    function syncSpec() {
      setState((current) => ({
        ...current,
        sessionId,
        spec: readSpec(ydoc),
      }));
    }

    function syncTheme(events: Y.YEvent<Y.Map<unknown>>[]) {
      const theme = readTheme(ydoc);
      setState((current) => ({ ...current, sessionId, theme }));

      const isLocal = events.some(
        (event) => event.transaction.origin === "local",
      );
      if (!isLocal && theme && onRemoteThemeChangeRef.current) {
        onRemoteThemeChangeRef.current(theme);
      }
    }

    function syncMeta() {
      setState((current) => ({
        ...current,
        sessionId,
        meta: readMeta(ydoc),
      }));
    }

    function syncCSS() {
      setState((current) => ({
        ...current,
        sessionId,
        themeCSS: readThemeCSS(ydoc),
      }));
    }

    import("@hocuspocus/provider")
      .then(({ HocuspocusProvider }) => {
        if (destroyed) return;

        console.log("[bridge-sync] Creating HocuspocusProvider", {
          wsUrl,
          sessionId,
        });

        provider = new HocuspocusProvider({
          url: wsUrl,
          name: sessionId,
          document: ydoc,
          onConnect() {
            console.log("[bridge-sync] Connected");
            setState((current) => ({
              ...current,
              sessionId,
              connected: true,
            }));
          },
          onDisconnect() {
            console.log("[bridge-sync] Disconnected");
            setState((current) => ({
              ...current,
              sessionId,
              connected: false,
              synced: false,
            }));
          },
          onSynced() {
            console.log("[bridge-sync] Synced");
            syncAll();
          },
        });

        setProviderState({ sessionId, provider });
      })
      .catch((err) => {
        console.error("[bridge-sync] Failed to load HocuspocusProvider:", err);
      });

    const ySpec = ydoc.getMap("spec");
    const yTheme = ydoc.getMap("theme");
    const yMeta = ydoc.getMap("meta");
    const yThemeCSS = ydoc.getText("themeCSS");

    ySpec.observeDeep(syncSpec);
    yTheme.observeDeep(syncTheme);
    yMeta.observe(syncMeta);
    yThemeCSS.observe(syncCSS);

    return () => {
      destroyed = true;
      ySpec.unobserveDeep(syncSpec);
      yTheme.unobserveDeep(syncTheme);
      yMeta.unobserve(syncMeta);
      yThemeCSS.unobserve(syncCSS);

      if (provider) {
        provider.destroy();
      }

      setProviderState((current) => {
        if (current.provider !== provider) return current;
        return { sessionId: null, provider: null };
      });
      setState((current) => {
        if (current.sessionId !== sessionId) return current;
        return { sessionId, ...EMPTY_SYNC_STATE };
      });
    };
  }, [sessionId, bridgeUrl, ydoc]);

  const provider =
    providerState.sessionId === sessionId ? providerState.provider : null;
  const visibleState =
    state.sessionId === sessionId ? state : { sessionId, ...EMPTY_SYNC_STATE };

  return {
    spec: visibleState.spec,
    theme: visibleState.theme,
    themeCSS: visibleState.themeCSS,
    meta: visibleState.meta,
    connected: visibleState.connected,
    synced: visibleState.synced,
    provider,
    ydoc,
  };
}
