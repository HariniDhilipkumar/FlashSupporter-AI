import {
  AlertTriangle,
  Bot,
  CloudRain,
  Info,
  MapPin,
  Mountain,
  ShieldCheck,
  Waves,
  Wind,
} from 'lucide-react';
import { DisasterAlert } from '../types';

interface AlertCardProps {
  alert: DisasterAlert;
  onAskAI?: (location: string, type: string) => void;
}

function getDisasterIcon(type: DisasterAlert['type']) {
  switch (type) {
    case 'Flood':
    case 'Flash Flood':
      return Waves;
    case 'Landslide':
      return Mountain;
    case 'Coastal Gale':
      return Wind;
    default:
      return CloudRain;
  }
}

export function AlertCard({ alert, onAskAI }: AlertCardProps) {
  const Icon = getDisasterIcon(alert.type);
  const isVerified = alert.sourceType === 'verified';

  const severityStyles =
    alert.severity === 'High'
      ? 'text-orange-700'
      : alert.severity === 'Moderate'
        ? 'text-amber-700'
        : 'text-slate-600';

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div
            className={`inline-flex items-center gap-1.5 font-semibold ${
              isVerified ? 'text-blue-700' : 'text-orange-700'
            }`}
          >
            {isVerified ? (
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{alert.sourceLabel}</span>
          </div>
          <span className="text-slate-500">{alert.reportedAt}</span>
        </div>

        <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-900">
          {alert.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 font-medium text-slate-800">
            <Icon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            {alert.type}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {alert.location} ({alert.district})
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className={`inline-flex items-center gap-1 font-semibold ${severityStyles}`}>
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            {alert.severity} Severity
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {alert.description}
        </p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3.5">
        <p className="text-xs leading-relaxed text-slate-700">
          <span className="font-semibold text-slate-900">Preparedness note: </span>
          {alert.recommendedAction}
        </p>

        {onAskAI && (
          <div className="mt-3 flex items-center justify-end">
            <button
              type="button"
              onClick={() => onAskAI(alert.district, alert.type)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
            >
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              Get AI Preparedness Guidance
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
