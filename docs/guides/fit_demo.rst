Landau density fit demo
=======================

This page draws the Landau density and the piecewise interpolant that fits it.
The degree slider sets the first-kind Chebyshev points per panel to degree plus 1.
The fit checks a panel at 4 times its point count of interior points and splits it while the error exceeds the tolerance.

Move the digits control to tighten the tolerance.
The readout shows the panel count, the degree, and the achieved error.

.. raw:: html

   <div class="fitdemo">
     <canvas id="fitdemoCanvas" width="1560" height="558" role="img"
       aria-label="Landau density and its piecewise interpolant panels at the chosen tolerance"></canvas>
     <p class="fitdemo-controls">
       <label for="fitdemoTol">Requested digits, tolerance 1e-n</label>
       <input type="range" id="fitdemoTol" min="2" max="14" step="1" value="2">
       <span id="fitdemoTolval" class="fitdemo-readout">1e-2</span>
       <label for="fitdemoDeg">Polynomial degree</label>
       <input type="range" id="fitdemoDeg" min="2" max="16" step="1" value="7">
       <span id="fitdemoDegval" class="fitdemo-readout">7</span>
     </p>
     <p><span id="fitdemoReadout" class="fitdemo-readout" aria-live="polite"></span></p>
   </div>
   <style>
     .fitdemo canvas { max-width: 100%; height: auto; border: 1px solid #c5d2e4; }
     .fitdemo-controls, .fitdemo-readout { font-family: monospace; }
   </style>

The digits slider sets the tolerance from 1e-2 to 1e-14.
The degree slider sets the polynomial degree of each panel from 2 to 16.
