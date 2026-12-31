export function KpiCard({label,value}:{label:string;value:string}){
  return <section aria-label={label}><h3>{label}</h3><p>{value}</p></section>;
}
