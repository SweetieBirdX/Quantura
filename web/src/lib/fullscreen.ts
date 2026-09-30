export type FullscreenHost = Pick<Document, 'fullscreenEnabled' | 'fullscreenElement' | 'exitFullscreen'> & {
  documentElement: Pick<HTMLElement, 'requestFullscreen'>
}

// The browser owns fullscreen state; a resolved request alone is not an active-state flag.
export async function toggleFullscreen(host: FullscreenHost): Promise<'unsupported' | 'failed' | null> {
  if (!host.fullscreenElement && (!host.fullscreenEnabled || !host.documentElement.requestFullscreen)) return 'unsupported'
  try {
    if (host.fullscreenElement) await host.exitFullscreen()
    else await host.documentElement.requestFullscreen()
    return null
  } catch {
    return 'failed'
  }
}
