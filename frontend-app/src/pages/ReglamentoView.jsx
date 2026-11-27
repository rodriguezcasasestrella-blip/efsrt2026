import React from 'react';
import Button from '../components/atoms/Button';

export default function ReglamentoView({ onBack }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Button variant="secondary" onClick={onBack} className="mb-6">
        &larr; Volver a la Principal
      </Button>

      <div className="bg-white p-8 rounded-lg shadow border border-gray-200 prose max-w-none">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          REGLAMENTO PARA EL DESARROLLO DE LAS EXPERIENCIAS FORMATIVAS EN SITUACIONES REALES DE TRABAJO
        </h1>
        <p className="text-center font-semibold text-gray-600 mb-6">I ESTP "ANDRÉS AVELINO CÁCERES DORREGARAY"</p>

        <div className="space-y-6 text-gray-700 text-justify">
          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">CAPÍTULO I: DEL CONTENIDO Y ALCANCES</h2>
            <p className="mt-2"><strong>Art. 1°</strong> El presente Reglamento establece los objetivos y procedimientos que los estudiantes de los Programas de Estudios deberán tomar en consideración para el desarrollo de las EFSRT y Prácticas Pre Profesionales.</p>
            <p className="mt-1"><strong>Art. 2°</strong> Tienen como propósito que los estudiantes consoliden, integren y/o amplíen conocimientos, habilidades y actitudes en situaciones reales de trabajo.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">CAPÍTULO II: DE LAS BASES LEGALES</h2>
            <p className="mt-2">Se rige bajo la Constitución Política del Perú, la Ley N° 30512 (Ley de Institutos y Escuelas de Educación Superior) y los Lineamientos Académicos Generales vigentes del MINEDU.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">CAPÍTULO III: DE LOS OBJETIVOS Y CARACTERÍSTICAS</h2>
            <p className="mt-2"><strong>Art. 6° Características:</strong> Las EFSRT son de ejecución obligatoria y requisito indispensable para la certificación modular y la obtención del título profesional técnico.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">CAPÍTULO IV: MODALIDADES DE DESARROLLO</h2>
            <p className="mt-2">Se pueden realizar de forma presencial, semipresencial o no presencial en:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><strong>En Centros Laborales:</strong> Empresas o instituciones formalmente constituidas mediante convenios específicos.</li>
              <li><strong>En el IESTP:</strong> A través de Proyectos Productivos aprobados institucionalmente o apoyo en Procesos Institucionales.</li>
            </ul>
          </section>
          <section className="mt-6">
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">
              CAPÍTULO V: CONVALIDACIÓN DE LAS EXPERIENCIAS FORMATIVAS EN SITUACIONES REALES DE TRABAJO O PRÁCTICAS PRE PROFESIONALES
            </h2>

            <p className="mt-2">
              <strong>Art. 8°:</strong> Las EFSRT o prácticas pre profesionales podrán convalidarse con la experiencia laboral en el sector productivo y/o servicio, siempre que el estudiante desarrolle o haya desarrollado actividades o funciones alineadas con las unidades de competencia de los módulos formativos.
            </p>

            <p className="mt-2">
              <strong>Art. 9°:</strong> La convalidación se sustenta con la presentación del certificado o constancia de trabajo o contrato, en los cuales conste el detalle de las actividades o funciones realizadas por el estudiante.
            </p>

            <p className="mt-2">
              <strong>Art. 10°:</strong> De manera excepcional el instituto podrá convalidar el desarrollo de las EFSRT o prácticas pre profesionales a través de actividades de voluntariado desarrolladas por el estudiante durante el año 2020, 2021 teniendo en cuenta que las actividades se vinculen con las competencias del módulo formativo del programa de estudios. (Este artículo se aplicará mientras dure el aislamiento originado por el Covid-19).
            </p>
            <p className="mt-1">
              Para el efecto el estudiante presentará un documento que acredite su participación en el desarrollo de actividades de voluntariado vinculadas a su programa de estudios o módulo formativo, además de un informe o reporte o bitácora acerca de las tareas desempeñadas durante su ejecución de las actividades de voluntariado.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">
              CAPÍTULO VI: DE LA EVALUACIÓN DE EXPERIENCIAS FORMATIVAS EN SITUACIONES REALES DE TRABAJO Y OTORGAMIENTO DE LA CONSTANCIA DE PRÁCTICAS PRE PROFESIONALES
            </h2>

            <p className="mt-2">
              <strong>Art. 11°:</strong> La evaluación de las experiencias formativas en situaciones reales de trabajo realizadas en el IESTP o en centros laborales será del siguiente modo:
            </p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>El desempeño del estudiante será evaluado a través de criterios establecidos en el módulo técnico profesional.</li>
              <li>La evaluación estará a cargo de un docente de la especialidad que acompañará todo el proceso y será designado con RD. de aprobación del Cuadro de Horas.</li>
              <li>La evaluación de las EFSRT es en el sistema vigesimal, siendo la nota mínima aprobatoria 13, resultado que será reportado a Secretaría Académica para su procesamiento.</li>
            </ul>

            <p className="mt-3">
              <strong>Art. 12°:</strong> Para el caso de las prácticas pre profesionales realizadas en el IESTP o en centros laborales será del siguiente modo:
            </p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>El desempeño del estudiante será evaluado a través de criterios establecidos en el módulo técnico profesional.</li>
              <li>El acompañamiento y supervisión del desarrollo de las prácticas pre profesionales del estudiante estará a cargo de un docente de la especialidad que será designado con RD. de aprobación del Cuadro de Horas.</li>
              <li>Al término de la ejecución de las prácticas pre profesionales del estudiante, el docente supervisor emitirá un informe dirigido al Coordinador del Programa de estudios detallando las actividades realizadas y el número de horas desarrolladas.</li>
              <li>Recepcionado el informe el Coordinador del Programa de estudios elaborará la constancia correspondiente y remitirá a Secretaría Académica.</li>
              <li>La obtención de la constancia de prácticas pre profesionales o la nota aprobatoria de ejecución de las EFSRT le permite al estudiante solicitar su certificado modular.</li>
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="text-lg font-bold text-gray-900 border-b pb-1">
              CAPÍTULO VII: ESTRUCTURA DEL PLAN DE TRABAJO PARA LA IMPLEMENTACIÓN DE LAS EXPERIENCIAS FORMATIVAS EN SITUACIONES REALES DE TRABAJO O PRÁCTICAS PRE PROFESIONALES
            </h2>

            <p className="mt-2">
              <strong>Art. 13°:</strong> Contenidos mínimos:
            </p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Denominación del proyecto.</li>
              <li>Objetivos.</li>
              <li>Responsables, desde el IESTP y desde los actores locales.</li>
              <li>La descripción de las actividades a desarrollar.</li>
              <li>Cronograma de ejecución.</li>
              <li>Número de estudiantes participantes del programa de estudios y módulos de ejecución.</li>
              <li>Número de créditos y contenidos de aprendizaje vinculados a las EFSRT o prácticas pre profesionales.</li>
            </ul>
          </section>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
        <a
          href="/reglamento-efsrt.pdf"
          download="Reglamento_EFSRT_IESTP.pdf"
          className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition"
        >
          Descargar Reglamento en PDF
        </a>
      </div>

    </div>
  );
}
