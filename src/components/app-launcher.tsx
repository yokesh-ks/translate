import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { apps } from '@/config/apps'

export function AppLauncher() {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Apps">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <circle cx="2" cy="2" r="1.5" />
                        <circle cx="8" cy="2" r="1.5" />
                        <circle cx="14" cy="2" r="1.5" />
                        <circle cx="2" cy="8" r="1.5" />
                        <circle cx="8" cy="8" r="1.5" />
                        <circle cx="14" cy="8" r="1.5" />
                        <circle cx="2" cy="14" r="1.5" />
                        <circle cx="8" cy="14" r="1.5" />
                        <circle cx="14" cy="14" r="1.5" />
                    </svg>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-0" align="end">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-3 pt-3 pb-2">Apps</p>
                <div className="grid grid-cols-3 gap-1 px-2 pb-2">
                    {apps.map((app) => (
                        <Tooltip key={app.name}>
                            <TooltipTrigger asChild>
                                <a
                                    href={app.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col items-center gap-1.5 rounded-lg p-2 hover:bg-accent transition-colors text-center group"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden group-hover:bg-primary/20 transition-colors">
                                        <img src={app.icon} alt={app.name} className="w-7 h-7 object-contain rounded-md overflow-hidden" />
                                    </div>
                                    <span className="text-xs font-medium text-foreground/80 leading-tight line-clamp-1 w-full">{app.name}</span>
                                </a>
                            </TooltipTrigger>
                            <TooltipContent>{app.name}</TooltipContent>
                        </Tooltip>
                    ))}
                </div>
            </PopoverContent>
        </Popover>
    )
}
