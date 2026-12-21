// Peptide Buyers site configuration and report-library behaviour.
const siteConfig = {
  telegramUrl: 'https://t.me/pepbuyers',
  email: 'peptidebuyers@protonmail.com',
  emailSubject: 'Peptide Buyers – Research Peptide Enquiry',
  reports: [
    {id:"42599",name:"Thymosin α1 20mg",date:"2026-11-22",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-42599.png",purity:"99.246%; 99.310%"},
    {id:"252871",name:"Retatrutide 20mg",date:"2026-11-19",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-252871.png",purity:"99.708%; 99.748%; 99.763%; 99.748%"},
    {id:"250421",name:"Tirzepatide 100mg",date:"2026-11-12",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-250421.png",purity:"99.931%"},
    {id:"250412",name:"Retatrutide 60mg",date:"2026-11-12",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-250412.png",purity:"99.845%"},
    {id:"250438",name:"MOTS-C 40mg",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-250438.png",purity:"98.817%"},
    {id:"250427",name:"SS-31 50mg",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-250427.png",purity:"99.834%"},
    {id:"248514",name:"TB-4 20mg (Full Chain)",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-248514.png",purity:"98.564%; 98.191%"},
    {id:"248506",name:"BPC-157 20mg",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-248506.png",purity:"99.860%; 99.894%"},
    {id:"248484",name:"Retatrutide 10mg",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-248484.png",purity:"99.053%; 99.081%"},
    {id:"248471",name:"BPC-157 10mg + TB-4 10mg (Full Chain)",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-248471.png",extra:"Reported quantities: BPC-157 11.81mg / 10.59mg; TB-500 10.94mg / 9.71mg"},
    {id:"42221",name:"BPC-157 / TB-4 / KPV 20/20/20mg blend",date:"2026-11-11",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-42221.png",purity:"99.008%",extra:"Blend purity: 99.008%"},
    {id:"248523",name:"Tirzepatide 20mg",date:"2026-11-10",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-248523.png",purity:"99.620%; 99.684%"},
    {id:"247266",name:"AC-SDKP 10mg + TB-frag (1-4)",date:"2026-11-09",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-247266.png",purity:"99.805%",extra:"Result: 12.24mg · Purity: 99.805%"},
    {id:"41728",name:"Retatrutide 40mg",date:"2026-11-04",image:"https://raw.githubusercontent.com/peptidebuyers/staticpage/main/reports/report-41728.png",purity:"99.832%; 99.855%; 99.699%"}
  ]
};
const telegram=document.getElementById('telegram');
const email=document.getElementById('email');
telegram.href=siteConfig.telegramUrl;telegram.target='_blank';telegram.rel='noopener noreferrer';telegram.removeAttribute('aria-disabled');
email.href='mailto:'+siteConfig.email+'?subject='+encodeURIComponent(siteConfig.emailSubject);email.removeAttribute('aria-disabled');
const list=document.getElementById('report-list');
const dateFormatter=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'});
for(const report of siteConfig.reports){
  const row=document.createElement('article');row.className='report-row';
  const info=document.createElement('div');info.className='report-info';
  const name=document.createElement('strong');name.textContent=report.name;
  const detail=document.createElement('small');detail.textContent=dateFormatter.format(new Date(report.date+'T00:00:00Z'))+' · Report #'+report.id;info.append(name,detail);
  const purityCell=document.createElement('div');purityCell.className='report-purity-cell';
  const purityLabel=document.createElement('span');purityLabel.className='report-column-label';purityLabel.textContent='Purity';
  const purityValue=document.createElement('strong');
  const purityNumbers=(report.purity||'').match(/\d+(?:\.\d+)?(?=%)/g)||[];
  const highestPurity=purityNumbers.length?Math.max(...purityNumbers.map(Number)).toFixed(3)+'%':'Not stated';
  purityValue.textContent=highestPurity;purityCell.append(purityLabel,purityValue);
  const actions=document.createElement('div');actions.className='report-actions';
  const view=document.createElement('button');view.type='button';view.className='view-report-button';view.textContent='View Report';
  view.addEventListener('click',()=>openReportViewer(report));actions.append(view);
  const thumbnail=document.createElement('img');thumbnail.className='report-thumbnail';thumbnail.src=report.image;thumbnail.alt='';thumbnail.loading='lazy';
  row.append(thumbnail,info,purityCell,actions);list.append(row);
}
const reportViewer=document.createElement('section');reportViewer.className='report-viewer';reportViewer.hidden=true;
reportViewer.setAttribute('role','dialog');reportViewer.setAttribute('aria-modal','true');reportViewer.setAttribute('aria-label','Laboratory report viewer');
reportViewer.innerHTML='<div class="report-viewer-panel"><div class="report-viewer-header"><strong class="report-viewer-title"></strong><button type="button" class="x report-viewer-close" aria-label="Close report">×</button></div><div class="report-viewer-image-wrap"><img alt="Laboratory testing report"></div></div>';
document.body.append(reportViewer);
let reopenReportsAfterViewer=false;
function closeReportViewer(){reportViewer.hidden=true;document.body.classList.remove('viewer-open');if(reopenReportsAfterViewer){reopenReportsAfterViewer=false;dialog.showModal();document.body.style.overflow='hidden';}}
function openReportViewer(report){
  reportViewer.querySelector('.report-viewer-title').textContent=report.name+' · Report #'+report.id;
  const image=reportViewer.querySelector('img');image.src=report.image;image.alt='Original laboratory report for '+report.name;
  reopenReportsAfterViewer=dialog.open;if(dialog.open)dialog.close();
  reportViewer.hidden=false;document.body.classList.add('viewer-open');document.body.style.overflow='hidden';
  reportViewer.querySelector('.report-viewer-close').focus();
}
reportViewer.querySelector('.report-viewer-close').addEventListener('click',closeReportViewer);
reportViewer.addEventListener('click',event=>{if(event.target===reportViewer)closeReportViewer();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!reportViewer.hidden)closeReportViewer();});
const dialog=document.getElementById('reports-dialog');
const opener=document.getElementById('open-reports');
opener.addEventListener('click',()=>{dialog.showModal();document.body.style.overflow='hidden';});
document.getElementById('close-x').addEventListener('click',()=>dialog.close());
document.getElementById('close-reports').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';opener.focus();});