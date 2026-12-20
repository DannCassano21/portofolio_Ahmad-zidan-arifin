import { Card, CardContent } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from "@/app/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { BarChart3, Database, TrendingUp, FolderOpen, ExternalLink, Calendar, X, ChevronDown, ChevronUp } from "lucide-react";
import { MobileCarousel } from "./MobileCarousel";
import { useState } from "react";
import { PROJECTS } from "@/data/portfolioData";

const PROJECT_ICONS = {
  "trending-up": TrendingUp,
  database: Database,
  "bar-chart": BarChart3,
} as const;

export function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  const projects = PROJECTS.map((proj) => ({
    ...proj,
    icon: PROJECT_ICONS[proj.iconKey],
  }));

  return (
    <section id="projects" className="py-6 md:py-10 px-4 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-2 md:mb-4">Projects</h2>
          <div className="w-16 md:w-20 h-1 bg-amber-600 mx-auto rounded-full"></div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5 mb-8 bg-amber-50 border-2 border-amber-200">
            <TabsTrigger value="all" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm">
              All
            </TabsTrigger>
            <TabsTrigger value="excel" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm">
              Excel
            </TabsTrigger>
            <TabsTrigger value="tableau" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm">
              Tableau
            </TabsTrigger>
            <TabsTrigger value="powerbi" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm">
              Power BI
            </TabsTrigger>
            <TabsTrigger value="visualparadigm" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-xs md:text-sm">
              BPMN
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Mobile Carousel */}
            <div className="md:hidden">
              <MobileCarousel slidesToShow={1.2}>
                {projects.map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </MobileCarousel>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:block">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(showAllProjects ? projects : projects.slice(0, 3)).map((project, index) => (
                  <ProjectCard key={`${project.name}-${index}`} project={project} />
                ))}
              </div>
              
              {/* Toggle Button */}
              {projects.length > 3 && (
                <div className="flex justify-center mt-6">
                  <Button 
                    type="button"
                    onClick={() => setShowAllProjects(!showAllProjects)}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    {showAllProjects ? (
                      <>
                        Tutup
                        <ChevronUp className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Lihat {projects.length - 3} Project Lainnya
                        <ChevronDown className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="excel" className="space-y-6">
            {/* Mobile Carousel */}
            <div className="md:hidden">
              <MobileCarousel slidesToShow={1.2}>
                {projects.filter(project => project.primaryTool === "excel").map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </MobileCarousel>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(project => project.primaryTool === "excel").map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tableau" className="space-y-6">
            {/* Mobile Carousel */}
            <div className="md:hidden">
              <MobileCarousel slidesToShow={1.2}>
                {projects.filter(project => project.primaryTool === "tableau").map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </MobileCarousel>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(project => project.primaryTool === "tableau").map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="powerbi" className="space-y-6">
            {/* Mobile Carousel */}
            <div className="md:hidden">
              <MobileCarousel slidesToShow={1.2}>
                {projects.filter(project => project.primaryTool === "powerbi").map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </MobileCarousel>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(project => project.primaryTool === "powerbi").map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="visualparadigm" className="space-y-6">
            {/* Mobile Carousel */}
            <div className="md:hidden">
              <MobileCarousel slidesToShow={1.2}>
                {projects.filter(project => project.primaryTool === "visualparadigm").map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </MobileCarousel>
            </div>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(project => project.primaryTool === "visualparadigm").map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: any }) {
  const Icon = project?.icon || FolderOpen;
  const accentColor = project?.color || "bg-amber-600";
  const highlightsList = Array.isArray(project?.highlights) ? project.highlights : [];
  const toolsList = Array.isArray(project?.tools) ? project.tools : [];
  const linksEntries = project?.links && typeof project.links === "object" ? Object.entries(project.links) : [];
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div>
          <Card className="border-2 border-amber-200 hover:border-amber-400 transition-all hover:shadow-xl relative overflow-hidden bg-white cursor-pointer">
            <div className={`absolute top-0 left-0 right-0 h-1.5 ${accentColor}`}></div>
            
            <CardContent className="p-4">
              <div className="flex flex-col">
                {/* Icon & Title */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full ${accentColor} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-sm leading-tight mb-1">
                      {project.name}
                    </h3>
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] px-2 py-0.5">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                
                {/* Year */}
                <div className="flex items-center gap-2 text-xs text-slate-600 mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{project.year} • {project.duration}</span>
                </div>

                {/* View Details Button - Visual Only */}
                <div className="w-full text-center py-2 px-3 text-xs border-2 border-amber-300 text-amber-700 rounded-md bg-white hover:bg-amber-50 transition-colors flex items-center justify-center gap-1.5">
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span className="font-medium">View Documentation</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogClose className="absolute top-4 right-4 rounded-full p-1 bg-white hover:bg-gray-100 border-2 border-gray-300 transition-colors z-50">
          <X className="w-5 h-5 text-gray-600" />
        </DialogClose>
        
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 pr-8">
            <Icon className="w-6 h-6 text-amber-600" />
            {project.name}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            {project.description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Scrapbook iframe for MANG OLIN */}
          {project.subtitle && (
            <div className="rounded-lg overflow-hidden border-2 border-teal-200">
              <iframe
                allowFullScreen
                allow="clipboard-write"
                scrolling="no"
                className="w-full h-[400px]"
                style={{ border: '1px solid lightgray' }}
                src="https://heyzine.com/flip-book/abc3e6faa9.html"
                title="MANG OLIN Scrapbook"
              />
            </div>
          )}

          {/* Scrapbook Placeholder for DPMPTSP & Data Mining */}
          {project.hasScrapbook && (
            <div className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-lg">
              <p className="text-sm text-center text-orange-700 font-medium italic">📊 Space untuk Laporan Proyek</p>
              <p className="text-xs text-center text-slate-500 mt-1">Dokumentasi laporan akan ditambahkan di sini</p>
            </div>
          )}

          {/* Project Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-amber-50 rounded-lg">
            {project.organization && (
              <div className="col-span-2">
                <span className="text-xs text-slate-600">Organization</span>
                <p className="font-semibold text-slate-900 text-sm">{project.organization}</p>
              </div>
            )}
            {project.department && (
              <div className="col-span-2">
                <span className="text-xs text-slate-600">Department</span>
                <p className="font-semibold text-slate-900 text-sm">{project.department}</p>
              </div>
            )}
            <div>
              <span className="text-xs text-slate-600">Type</span>
              <p className="font-semibold text-slate-900">{project.type}</p>
            </div>
            <div>
              <span className="text-xs text-slate-600">Year</span>
              <p className="font-semibold text-slate-900">{project.year}</p>
            </div>
            {project.location && (
              <div className="col-span-2">
                <span className="text-xs text-slate-600">Location</span>
                <p className="font-semibold text-slate-900 text-sm">{project.location}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Key Highlights</h4>
            <ul className="space-y-1.5">
              {highlightsList.map((highlight: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-amber-600 mt-0.5">★</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Responsibilities - if available */}
          {(project.responsibilities?.length > 0 || (project.description && Array.isArray(project.description))) && (
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Responsibilities</h4>
              <ul className="space-y-1.5">
                {(project.responsibilities ?? project.description).map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="text-amber-600 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Impact & Results</h4>
            <p className="text-slate-700 text-sm leading-relaxed bg-green-50 border-l-4 border-green-500 p-3 rounded">
              {project.impact}
            </p>
          </div>

          {/* Key Achievements - if available */}
          {project.achievements && (
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Key Achievements</h4>
              <div className="space-y-2">
                {project.achievements.map((achievement: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 text-sm bg-green-50 border-l-4 border-green-500 p-3 rounded">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-slate-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Technical Documentation</h4>
            <p className="text-slate-700 text-sm leading-relaxed">{project.documentation}</p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Tools & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {toolsList.map((tool: string, toolIndex: number) => (
                <Badge key={toolIndex} className="bg-amber-100 text-amber-800 border-amber-300">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          {/* Technical Skills - if available */}
          {project.technicalSkills && (
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Technical Skills Applied</h4>
              <div className="flex flex-wrap gap-2">
                {project.technicalSkills.map((skill: string, skillIndex: number) => (
                  <Badge key={skillIndex} className="bg-blue-100 text-blue-800 border-blue-300">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Key Insights - if available */}
          {project.keyInsights && (
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Key Insights</h4>
              <div className="space-y-2">
                {project.keyInsights.map((insight: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 text-sm bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                    <span className="text-blue-600 font-bold">→</span>
                    <span className="text-slate-700">{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-2">Links & Resources</h4>
            <div className="flex flex-wrap gap-2">
              {linksEntries.map(([key, value]: [string, any]) => (
                <Button key={key} variant="outline" size="sm" className="text-xs" asChild>
                  <a href={value} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}